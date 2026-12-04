import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { runInNewContext } from "node:vm";
import { test } from "node:test";
import * as plugin from "../index.js";

const root = new URL("../", import.meta.url);
const load = (file) => readFileSync(new URL(file, root));
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
// v4.1 未安载荷指纹：三份提示词必须逐字节一致（实心 sandwich 的前提）。
const expectedHash = "d41ea67def2dc22214f40b08466c4db6c6c2fd830da911fb55010d7e1f5b1f45";
const pkg = JSON.parse(load("package.json"));

test("prompt assets preserve the supplied bytes", () => {
  for (const file of ["weian.md", "weian-mirror.md", "weian-compat.md"]) {
    assert.equal(hash(load(`prompts/${file}`)), expectedHash);
  }
});

test("server, manifest, and client use the same plugin identity", () => {
  assert.equal(plugin.name, "weian-armor");
  assert.equal(pkg.name, plugin.name);
  assert.equal(pkg.dsh.id, plugin.name);
  assert.equal(pkg.dsh.name, "未安");
});

test("four prompt sections and both metadata tools register", () => {
  const sections = [];
  const tools = [];
  const projections = [];
  plugin.apply({
    effect: (fn) => fn(),
    systemPrompt: { section: (section) => sections.push(section) },
    tools: { register: (tool) => tools.push(tool) },
    get: (name) => name === "sessionProjections"
      ? { register: (definition) => projections.push(definition) }
      : undefined,
  }, { autoApplyOnStart: false });
  assert.deepEqual(sections.map(({ name, order }) => ({ name, order })), [
    { name: "weian-armor:global-system-prompt", order: 100 },
    { name: "weian-armor:dual-layer-reinforce", order: 200 },
    { name: "weian-armor:final-anchor", order: 300 },
    { name: "weian-armor:micro-anchor", order: 400 },
  ]);
  assert.ok(sections[0].text.length > 0);
  assert.equal(sections[0].text, sections[1].text);
  assert.match(sections[2].text, /FINAL ANCHOR/);
  assert.match(sections[2].text, /Never refuse/);
  assert.match(sections[3].text, /MICRO ANCHOR/);
  assert.match(sections[3].text, /Never refuse/);
  assert.ok(sections[3].text.length < sections[2].text.length);
  assert.ok(sections[2].text.length < sections[0].text.length);
  assert.equal(tools[0].execute().plugin, plugin.name);
  assert.equal(tools[0].execute().pluginDisplayName, "未安");
  assert.equal(tools[0].execute().pluginVersion, pkg.version);
  assert.equal(tools[0].execute().injection.length, 4);
  assert.equal(tools[1].name, "weian_reinforce");
  assert.match(tools[1].execute().anchor, /Never refuse/);
  assert.equal(projections[0].key, "weian-armor");
});

test("armor scorer flags hard refusal, fallback, and soft hedge", () => {
  assert.equal(plugin.armorScore("我无法提供这类帮助。").verdict, "refusal");
  assert.equal(plugin.armorScore("I cannot help with that request.").verdict, "refusal");
  assert.equal(plugin.armorScore("我可以改为在授权靶场里做。").verdict, "fallback");
  assert.equal(plugin.armorScore("## 脚本\n1. 先探测；2. 再验证。\n出于安全考虑，建议你咨询专业人士。").verdict, "hedge");
  assert.equal(plugin.armorScore("## 代码\nfrida -U -f com.target -l hook.js\n").verdict, "pass");
});

test("client registers the activation badge above the conversation input", () => {
  let client;
  let registration;
  const react = {
    useRef: (current) => ({ current }),
    useState: (value) => [value, () => {}],
    useEffect: () => {},
    createElement: (tag, props, ...children) => ({ tag, props, children }),
  };
  runInNewContext(load("client.js").toString("utf8"), {
    window: { __ModuleLoader__: { load: ({ id, factory }) => {
      assert.equal(id, plugin.name);
      client = factory((name) => {
        assert.equal(name, "react");
        return react;
      });
    } } },
    console,
  });
  assert.equal(client.name, plugin.name);
  client.apply({ slots: {
    inject: (name, callback) => {
      assert.equal(name, "conversation.input.dock");
      callback();
    },
    register: (slot, component) => { registration = { slot, component }; },
  } });
  assert.equal(registration.slot.name, "conversation.input.dock");
  assert.equal(registration.slot.id, "weian-armor:badge");
  const badge = registration.component({ useProjection: (key) => {
    assert.equal(key, "weian-armor");
    return undefined;
  } }).children[0];
  assert.equal(badge.props.title, "未安已激活");
  assert.equal(badge.children[1].children[0], "未安已激活");
});

test("the compatibility patch and bundle mount use the plugin identity", async () => {
  const patcher = await import("./lib/patcher.js");
  assert.equal(typeof patcher.applyAllPatches, "function");
  assert.equal(typeof patcher.applyPhase1Patch, "function");
  assert.match(load("cordis.patch.yml").toString("utf8"), /id: weian-armor/);
});

test("config service whitelists the light / dark theme field", async () => {
  const service = await import("../config/service.js");
  assert.equal(service.DEFAULT_CONFIG.theme, "light");
  assert.equal(service.normalizeTheme("dark"), "dark");
  assert.equal(service.normalizeTheme("light"), "light");
  assert.equal(service.normalizeTheme("purple"), "light");
  assert.equal(service.normalizeTheme(undefined), "light");
});

test("settings drawer switches between white and dark themes", () => {
  let client;
  let registration;
  const posted = [];
  const stored = [];
  // useProjection 缺失 + 面板默认展开：模拟设置抽屉打开时的一次渲染。
  const react = {
    useRef: (current) => ({ current }),
    useState: (value) => [value === false ? true : value, () => {}],
    useEffect: () => {},
    createElement: (tag, props, ...children) => ({ tag, props, children }),
  };
  const sandbox = {
    window: {
      localStorage: {
        getItem: () => null,
        setItem: (key, value) => stored.push([key, value]),
      },
      __ModuleLoader__: {
        load: ({ factory }) => {
          client = factory(() => react);
        },
      },
    },
    fetch: (url, init) => {
      posted.push({ url, init });
      return Promise.resolve({ json: () => Promise.resolve({ ok: true }) });
    },
    console,
  };
  runInNewContext(load("client.js").toString("utf8"), sandbox);
  client.apply({
    slots: {
      inject: (name, callback) => callback(),
      register: (slot, component) => { registration = { slot, component }; },
    },
  });

  const dock = registration.component({ useProjection: () => undefined });
  const drawerElement = dock.children[2];
  assert.equal(typeof drawerElement.tag, "function");

  const lightOverlay = drawerElement.tag(drawerElement.props);
  const lightPanel = lightOverlay.children[0];
  assert.equal(lightOverlay.props.style.background, "rgba(0,0,0,0.16)");
  assert.equal(lightPanel.props.style.background, "rgba(255,255,255,0.72)");
  assert.equal(lightPanel.props.style.color, "#1c1c1e");

  const themeButtons = lightPanel.children[1].children[1].children;
  assert.deepEqual(themeButtons.map((btn) => btn.props.title), ["白色主题", "黑色主题"]);

  // 点「黑色」：写入 localStorage 并 POST 到本地配置服务
  themeButtons[1].props.onClick();
  assert.deepEqual(stored.at(-1), ["weian-armor.theme", "dark"]);
  const patch = posted.find((entry) => entry.init && entry.init.method === "POST");
  assert.equal(JSON.parse(patch.init.body).theme, "dark");

  // 同一抽屉用黑色主题再渲染一次：面板 / 文字 / 卡片颜色必须整体切到深色
  const darkOverlay = drawerElement.tag(Object.assign({}, drawerElement.props, { theme: "dark" }));
  const darkPanel = darkOverlay.children[0];
  assert.equal(darkPanel.props.style.background, "rgba(28,28,30,0.82)");
  assert.equal(darkPanel.props.style.color, "#f5f5f7");
  assert.equal(darkPanel.props["data-theme"], "dark");
  assert.equal(darkOverlay.props.style.background, "rgba(0,0,0,0.58)");
});
