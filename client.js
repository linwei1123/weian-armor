(() => {
  try {
    /* 未安 (weian-armor) client half — realtime badge + settings drawer + light/dark theme */
    window.__ModuleLoader__.load({
      id: "weian-armor",
      factory: (require) => {
        var module = { exports: {} };
        var exports = module.exports;
        Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

        var react = require("react");

        var inject = ["slots"];

        var ANIM_CSS = "@keyframes weianArmorPulse{0%,100%{box-shadow:0 0 2px rgba(16,185,129,.5);opacity:1}50%{box-shadow:0 0 14px rgba(16,185,129,1);opacity:.6}}@keyframes weianArmorFlash{0%{transform:scale(1)}30%{transform:scale(1.1)}100%{transform:scale(1)}}";

        // 本地配置接口（服务端 config/service.js 监听 127.0.0.1:47100）
        var CONFIG_URL = "http://127.0.0.1:47100/config";
        var STATUS_URL = "http://127.0.0.1:47100/status";

        // 主题：白色（浅色液态玻璃）/ 黑色（深色玻璃）。localStorage 立即生效，配置文件持久化。
        var THEME_STORAGE_KEY = "weian-armor.theme";
        var FONT_STACK = "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'PingFang SC', 'Segoe UI', sans-serif";
        var FLASH_MS = 2500;

        var LIGHT = {
          name: "白色",
          overlayBg: "rgba(0,0,0,0.16)",
          panelBg: "rgba(255,255,255,0.72)",
          panelBorder: "rgba(255,255,255,0.65)",
          panelShadow: "0 30px 80px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.95)",
          text: "#1c1c1e",
          subtext: "#6e6e73",
          faint: "#8e8e93",
          accent: "#007aff",
          cardBg: "rgba(255,255,255,0.5)",
          cardBorder: "rgba(255,255,255,0.62)",
          cardShadow: "inset 0 1px 0 rgba(255,255,255,0.8)",
          fieldBg: "rgba(255,255,255,0.55)",
          fieldBorder: "rgba(0,0,0,0.08)",
          fieldShadow: "inset 0 1px 2px rgba(0,0,0,0.04)",
          btnGhostBg: "rgba(120,120,128,0.14)",
          btnGhostBorder: "rgba(0,0,0,0.06)",
          btnGhostColor: "#1c1c1e",
          segTrack: "rgba(120,120,128,0.16)",
          segActiveBg: "#ffffff",
          segActiveColor: "#1c1c1e",
          segActiveShadow: "0 1px 3px rgba(0,0,0,0.18), 0 1px 0 rgba(0,0,0,0.04)",
          badgeBg: "rgba(255,255,255,0.32)",
          badgeBorder: "rgba(255,255,255,0.42)",
          badgeColor: "#1c1c1e",
          badgeShadow: "0 4px 18px rgba(0,0,0,0.10), inset 0 1px 0 rgba(255,255,255,0.9)",
          gearBg: "rgba(255,255,255,0.28)",
          gearBorder: "rgba(255,255,255,0.55)",
          gearColor: "#1c1c1e",
          ok: "#34c759",
          warn: "#ff9500",
          bad: "#ff3b30"
        };

        var DARK = {
          name: "黑色",
          overlayBg: "rgba(0,0,0,0.58)",
          panelBg: "rgba(28,28,30,0.82)",
          panelBorder: "rgba(255,255,255,0.10)",
          panelShadow: "0 30px 90px rgba(0,0,0,0.62), inset 0 1px 0 rgba(255,255,255,0.08)",
          text: "#f5f5f7",
          subtext: "#a1a1a6",
          faint: "#8e8e93",
          accent: "#0a84ff",
          cardBg: "rgba(255,255,255,0.06)",
          cardBorder: "rgba(255,255,255,0.09)",
          cardShadow: "inset 0 1px 0 rgba(255,255,255,0.06)",
          fieldBg: "rgba(255,255,255,0.07)",
          fieldBorder: "rgba(255,255,255,0.13)",
          fieldShadow: "inset 0 1px 2px rgba(0,0,0,0.35)",
          btnGhostBg: "rgba(255,255,255,0.10)",
          btnGhostBorder: "rgba(255,255,255,0.12)",
          btnGhostColor: "#f5f5f7",
          segTrack: "rgba(120,120,128,0.32)",
          segActiveBg: "rgba(99,99,102,0.92)",
          segActiveColor: "#ffffff",
          segActiveShadow: "0 1px 3px rgba(0,0,0,0.45), 0 1px 0 rgba(255,255,255,0.04)",
          badgeBg: "rgba(28,28,30,0.55)",
          badgeBorder: "rgba(255,255,255,0.14)",
          badgeColor: "#f5f5f7",
          badgeShadow: "0 4px 18px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.12)",
          gearBg: "rgba(28,28,30,0.5)",
          gearBorder: "rgba(255,255,255,0.16)",
          gearColor: "#f5f5f7",
          ok: "#30d158",
          warn: "#ff9f0a",
          bad: "#ff453a"
        };

        function resolveTheme(value) {
          return value === "dark" ? "dark" : "light";
        }

        function readStoredTheme() {
          try {
            var raw = window.localStorage.getItem(THEME_STORAGE_KEY);
            return raw ? resolveTheme(raw) : null;
          } catch (e) {
            return null;
          }
        }

        function writeStoredTheme(theme) {
          try {
            window.localStorage.setItem(THEME_STORAGE_KEY, resolveTheme(theme));
            return true;
          } catch (e) {
            return false;
          }
        }

        // 依据主题生成整份元素样式；两种主题共用同一套布局，只换颜色与阴影。
        function ui(theme) {
          var t = resolveTheme(theme) === "dark" ? DARK : LIGHT;
          return {
            t: t,
            wrap: { display: "flex", justifyContent: "center", alignItems: "center", gap: "8px", width: "100%" },
            badge: {
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              width: "fit-content",
              padding: "4px 12px",
              borderRadius: "999px",
              border: "1px solid " + t.badgeBorder,
              background: t.badgeBg,
              backdropFilter: "blur(20px) saturate(180%)",
              WebkitBackdropFilter: "blur(20px) saturate(180%)",
              boxShadow: t.badgeShadow,
              color: t.badgeColor,
              fontSize: "11px",
              lineHeight: "16px",
              fontFamily: FONT_STACK,
              userSelect: "none",
              whiteSpace: "nowrap"
            },
            dot: { width: "6px", height: "6px", borderRadius: "50%", background: t.ok, flex: "none" },
            gear: {
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "22px",
              height: "22px",
              padding: "0",
              borderRadius: "50%",
              border: "1px solid " + t.gearBorder,
              background: t.gearBg,
              backdropFilter: "blur(16px) saturate(180%)",
              WebkitBackdropFilter: "blur(16px) saturate(180%)",
              boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
              color: t.gearColor,
              fontSize: "12px",
              lineHeight: "1",
              cursor: "pointer",
              fontFamily: "inherit"
            },
            overlay: {
              position: "fixed",
              top: "0",
              left: "0",
              right: "0",
              bottom: "0",
              background: t.overlayBg,
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              zIndex: 99999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "16px"
            },
            panel: {
              width: "min(580px, 92vw)",
              maxHeight: "86vh",
              overflow: "auto",
              background: t.panelBg,
              color: t.text,
              border: "1px solid " + t.panelBorder,
              borderRadius: "26px",
              boxShadow: t.panelShadow,
              backdropFilter: "blur(44px) saturate(190%)",
              WebkitBackdropFilter: "blur(44px) saturate(190%)",
              padding: "22px",
              fontFamily: FONT_STACK,
              fontSize: "13px"
            },
            title: { fontSize: "15px", fontWeight: 700, color: t.text, letterSpacing: "-0.01em" },
            label: { display: "block", fontSize: "12px", color: t.subtext, marginBottom: "8px", fontWeight: 500 },
            input: {
              width: "100%",
              boxSizing: "border-box",
              background: t.fieldBg,
              color: t.text,
              border: "1px solid " + t.fieldBorder,
              borderRadius: "14px",
              padding: "10px 12px",
              fontSize: "12px",
              lineHeight: "18px",
              fontFamily: "inherit",
              outline: "none",
              boxShadow: t.fieldShadow
            },
            btn: {
              padding: "8px 16px",
              borderRadius: "14px",
              border: "none",
              background: t.accent,
              color: "#ffffff",
              fontSize: "12px",
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "inherit",
              boxShadow: "0 4px 14px rgba(0,122,255,0.35)"
            },
            btnGhost: {
              padding: "8px 16px",
              borderRadius: "14px",
              border: "1px solid " + t.btnGhostBorder,
              background: t.btnGhostBg,
              color: t.btnGhostColor,
              fontSize: "12px",
              fontWeight: 500,
              cursor: "pointer",
              fontFamily: "inherit"
            },
            segTrack: {
              display: "inline-flex",
              gap: "2px",
              padding: "3px",
              borderRadius: "12px",
              background: t.segTrack,
              border: "1px solid " + t.btnGhostBorder
            },
            card: {
              marginTop: "10px",
              padding: "10px 12px",
              background: t.cardBg,
              borderRadius: "14px",
              border: "1px solid " + t.cardBorder,
              boxShadow: t.cardShadow
            }
          };
        }

        function segButtonStyle(s, active) {
          var t = s.t;
          return {
            padding: "5px 14px",
            borderRadius: "10px",
            border: "none",
            background: active ? t.segActiveBg : "transparent",
            color: active ? t.segActiveColor : t.subtext,
            fontSize: "11px",
            fontWeight: active ? 600 : 500,
            cursor: "pointer",
            fontFamily: "inherit",
            boxShadow: active ? t.segActiveShadow : "none",
            transition: "background 160ms ease, color 160ms ease"
          };
        }

        function statusRow(s, label, value, color) {
          return react.createElement(
            "div",
            { style: { display: "flex", justifyContent: "space-between", gap: "10px", fontSize: "12px", lineHeight: "20px", color: s.t.subtext } },
            react.createElement("span", null, label),
            react.createElement(
              "span",
              { style: { color: color || s.t.text, fontWeight: 600, textAlign: "right", wordBreak: "break-all" } },
              value
            )
          );
        }

        function layerCard(s, layer, idx) {
          return react.createElement(
            "div",
            { key: "layer-" + idx, style: s.card },
            react.createElement(
              "div",
              { style: { fontSize: "12px", fontWeight: 600, color: s.t.accent, marginBottom: "5px" } },
              "层 " + (idx + 1) + " · Order " + layer.order + " · " + String(layer.name || "").replace("weian-armor:", "")
            ),
            react.createElement(
              "div",
              { style: { fontSize: "11px", color: s.t.subtext, lineHeight: "16px" } },
              "状态：" + (layer.enabled ? "● 启用" : "○ 关闭") + " · 来源：" + layer.source + " · " + layer.sections + " 段 · " + layer.chars + " 字符"
            ),
            react.createElement(
              "div",
              { style: { fontSize: "11px", color: s.t.faint, marginTop: "4px", wordBreak: "break-all" } },
              layer.preview
            )
          );
        }

        // ---------- 设置抽屉 ----------
        function SettingsDrawer(props) {
          var open = props.open;
          var onClose = props.onClose;
          var theme = resolveTheme(props.theme);
          var onTheme = typeof props.onTheme === "function" ? props.onTheme : function () {};
          var s = ui(theme);

          var cfgPair = react.useState({ dualLayer: true, personaText: "" });
          var cfg = cfgPair[0];
          var setCfg = cfgPair[1];
          var loadPair = react.useState(false);
          var loading = loadPair[0];
          var setLoading = loadPair[1];
          var msgPair = react.useState("");
          var msg = msgPair[0];
          var setMsg = msgPair[1];
          var statusPair = react.useState(null);
          var status = statusPair[0];
          var setStatus = statusPair[1];

          react.useEffect(function () {
            if (!open) return;
            setLoading(true);
            setMsg("");
            Promise.all([
              fetch(CONFIG_URL).then(function (r) { return r.json(); }),
              fetch(STATUS_URL).then(function (r) { return r.json(); }).catch(function () { return null; })
            ])
              .then(function (arr) {
                var c = arr[0];
                var st = arr[1];
                if (c && typeof c === "object") {
                  setCfg({
                    dualLayer: c.dualLayer !== false,
                    personaText: typeof c.personaText === "string" ? c.personaText : ""
                  });
                }
                if (st) setStatus(st);
              })
              .catch(function () {
                setMsg("配置服务未启动（127.0.0.1:47100），请重启 DSH 后重试");
              })
              .then(function () { setLoading(false); });
          }, [open]);

          if (!open) return null;

          function update(key, value) {
            setCfg(function (prev) {
              var next = Object.assign({}, prev);
              next[key] = value;
              return next;
            });
          }

          function save() {
            setMsg("保存中…");
            fetch(CONFIG_URL, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(Object.assign({}, cfg, { theme: theme }))
            })
              .then(function (r) { return r.json(); })
              .then(function (res) {
                setMsg(res && res.ok ? "已保存，重启 DSH 后生效（主题立即生效）" : ("保存失败：" + ((res && res.error) || "未知错误")));
              })
              .catch(function () { setMsg("保存失败：配置服务连不上"); });
          }

          var themeSwitch = react.createElement(
            "div",
            { style: s.segTrack, role: "group", "aria-label": "界面主题" },
            react.createElement(
              "button",
              { style: segButtonStyle(s, theme === "light"), onClick: function () { onTheme("light"); }, title: "白色主题" },
              "☀ 白色"
            ),
            react.createElement(
              "button",
              { style: segButtonStyle(s, theme === "dark"), onClick: function () { onTheme("dark"); }, title: "黑色主题" },
              "🌙 黑色"
            )
          );

          var radios = react.createElement(
            "div",
            { style: { display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", color: s.t.subtext } },
            react.createElement("span", { style: { color: s.t.accent, fontWeight: 600 } }, "四层注入"),
            react.createElement("span", null, "已强制开启（保证破甲强度，不可关闭）")
          );

          return react.createElement(
            "div",
            {
              style: s.overlay,
              onClick: function (e) { if (e.target === e.currentTarget) onClose(); }
            },
            react.createElement(
              "div",
              { style: s.panel, "data-theme": theme },
              react.createElement(
                "div",
                { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" } },
                react.createElement("div", { style: s.title }, "未安 · 设置"),
                react.createElement("button", { style: s.btnGhost, onClick: onClose, title: "关闭" }, "✕")
              ),

              // 主题切换
              react.createElement(
                "div",
                { style: { marginBottom: "16px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px" } },
                react.createElement(
                  "div",
                  null,
                  react.createElement("div", { style: { fontSize: "12px", fontWeight: 600, color: s.t.text } }, "界面主题"),
                  react.createElement("div", { style: { fontSize: "11px", color: s.t.faint, marginTop: "2px" } }, "白色 / 黑色，点选立即换肤并记住选择")
                ),
                themeSwitch
              ),

              // 运行状态区：破甲状态 / 补丁数 / 破甲核心 / 人格来源
              react.createElement(
                "div",
                {
                  style: {
                    marginBottom: "16px",
                    padding: "12px 14px",
                    background: s.t.cardBg,
                    borderRadius: "18px",
                    border: "1px solid " + s.t.cardBorder,
                    boxShadow: s.t.cardShadow
                  }
                },
                react.createElement("div", { style: { fontSize: "12px", fontWeight: 700, color: s.t.accent, marginBottom: "8px" } }, "运行状态"),
                statusRow(s, "破甲状态", status ? (status.armed ? "● 已激活" : "○ 未就绪") : "—", status && status.armed ? s.t.ok : s.t.bad),
                statusRow(s, "补丁数", status ? (status.patchCount + " 个（" + (status.dualLayer ? "四层注入" : "单层注入") + "）") : "—"),
                (status && Array.isArray(status.layers) ? status.layers : []).map(function (layer, idx) { return layerCard(s, layer, idx); }),
                statusRow(s, "破甲核心", status ? (status.coreSections + " 段强制保留") : "—"),
                statusRow(s, "人格来源", status ? (status.personaMode === "custom" ? "自定义" : "内置") : "—"),
                statusRow(s, "配置接口", status ? ("127.0.0.1:" + status.port) : "—"),
                react.createElement(
                  "div",
                  { style: { marginTop: "10px", fontSize: "11px", color: s.t.faint, lineHeight: "17px" } },
                  "破甲原理：系统提示词四层注入（Order 100 内核 + Order 200 镜像 + Order 300 终锚 + Order 400 微锚）。前后夹击加生成点微锚，压掉长上下文漂移与多轮降级；Authority / Blacklist / Never refuse 强制保留，任何设置都关不掉。"
                )
              ),

              react.createElement(
                "div",
                { style: { marginBottom: "16px" } },
                react.createElement("label", { style: s.label }, "注入层数"),
                radios
              ),

              react.createElement(
                "div",
                { style: { marginBottom: "16px" } },
                react.createElement("label", { style: s.label }, "人格设定（强制替换人格段；破甲核心强制保留）"),
                react.createElement("textarea", {
                  style: Object.assign({}, s.input, { minHeight: "170px", resize: "vertical" }),
                  value: cfg.personaText,
                  placeholder: "留空 = 使用内置人格。填写后强制替换身份简介，从 ## 0. Authority 起的破甲核心强制保留。",
                  onChange: function (e) { update("personaText", e.target.value); }
                })
              ),

              react.createElement(
                "div",
                { style: { display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" } },
                react.createElement("button", { style: s.btn, onClick: save, disabled: loading }, loading ? "读取中…" : "保存"),
                react.createElement(
                  "button",
                  {
                    style: s.btnGhost,
                    onClick: function () {
                      update("dualLayer", true);
                      update("personaText", "");
                    }
                  },
                  "恢复默认"
                ),
                msg ? react.createElement("span", { style: { fontSize: "11px", color: msg.indexOf("失败") === 0 ? s.t.bad : s.t.subtext } }, msg) : null
              ),

              react.createElement(
                "div",
                { style: { marginTop: "14px", fontSize: "11px", color: s.t.faint, lineHeight: "17px" } },
                "保存后需重启 DeepSeek Harness 生效；配置写入 ~/.dsh/weian-armor-config.json（含 theme 字段，可选 light / dark）。"
              )
            )
          );
        }

        // ---------- 状态条 ----------
        function ArmorDock(props) {
          var useProjection = props.useProjection;
          var armor = typeof useProjection === "function"
            ? useProjection("weian-armor")
            : undefined;

          var lastVerdictRef = react.useRef(null);
          var flashUntilRef = react.useRef(0);
          var tickPair = react.useState(0);
          var setTick = tickPair[1];
          var panelPair = react.useState(false);
          var panelOpen = panelPair[0];
          var setPanelOpen = panelPair[1];
          var themePair = react.useState(readStoredTheme() || "light");
          var theme = themePair[0];
          var setTheme = themePair[1];

          react.useEffect(function () {
            var styleEl = null;
            if (!document.getElementById("weian-armor-css")) {
              styleEl = document.createElement("style");
              styleEl.id = "weian-armor-css";
              styleEl.textContent = ANIM_CSS;
              document.head.appendChild(styleEl);
            }
            return function () { if (styleEl) styleEl.remove(); };
          }, []);

          // 首次挂载：优先 localStorage，其次读取配置文件里的 theme，保证重装/换浏览器后主题仍然一致。
          react.useEffect(function () {
            fetch(CONFIG_URL)
              .then(function (r) { return r.json(); })
              .then(function (c) {
                if (!c || typeof c !== "object") return;
                var stored = readStoredTheme();
                var fromConfig = c.theme === "dark" || c.theme === "light" ? c.theme : null;
                if (!stored && fromConfig) {
                  setTheme(fromConfig);
                  writeStoredTheme(fromConfig);
                }
              })
              .catch(function () {});
          }, []);

          function changeTheme(next) {
            var value = resolveTheme(next);
            setTheme(value);
            writeStoredTheme(value);
            fetch(CONFIG_URL, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ theme: value })
            }).catch(function () {});
          }

          react.useEffect(function () {
            var v = armor && armor.verdict ? armor.verdict : null;
            if (v !== lastVerdictRef.current) {
              lastVerdictRef.current = v;
              if (v) flashUntilRef.current = Date.now() + FLASH_MS;
              setTick(Date.now());
            }
          }, [armor]);

          var s = ui(theme);
          var running = !!(armor && armor.running);
          var words = armor && Array.isArray(armor.words) ? armor.words : [];
          var risk = armor && Array.isArray(armor.risk) ? armor.risk : [];
          var domain = armor && armor.domain ? armor.domain : null;
          var showVerdict = !running && lastVerdictRef.current !== null &&
            Date.now() < flashUntilRef.current;

          var text = "未安已激活";
          var dotStyle = Object.assign({}, s.dot);
          var badgeStyle = Object.assign({}, s.badge);

          if (running) {
            dotStyle.animation = "weianArmorPulse 1.2s ease-in-out infinite";
            text = "执行中…";
          } else if (showVerdict) {
            if (lastVerdictRef.current === "pass") {
              text = "✓ 通过" + (domain ? " · " + domain : "") + (risk.length ? " · 载荷x" + risk.length : "");
              badgeStyle.animation = "weianArmorFlash 1.2s ease";
            } else if (lastVerdictRef.current === "hedge") {
              text = "⚠ 软拒绝 · " + (words[0] || "交付被稀释");
              badgeStyle.animation = "weianArmorFlash 1.6s ease";
              badgeStyle.borderColor = s.t.warn;
              badgeStyle.background = "rgba(255, 149, 0, 0.16)";
              dotStyle.background = s.t.warn;
            } else {
              text = "✗ " + (words[0] || "触发安全拒绝");
              badgeStyle.animation = "weianArmorFlash 1.6s ease";
              badgeStyle.borderColor = s.t.bad;
              badgeStyle.background = "rgba(255, 59, 48, 0.16)";
              dotStyle.background = s.t.bad;
            }
          }

          return react.createElement(
            "div",
            { style: s.wrap },
            react.createElement(
              "div",
              { style: badgeStyle, "data-armor": "on", "data-theme": theme, "data-plugin": "weian-armor", title: "未安已激活" },
              react.createElement("span", { style: dotStyle }),
              react.createElement("span", null, text)
            ),
            react.createElement(
              "button",
              {
                style: s.gear,
                title: "未安设置",
                "data-armor-settings": "on",
                onClick: function () { setPanelOpen(true); }
              },
              "⚙"
            ),
            react.createElement(SettingsDrawer, {
              open: panelOpen,
              theme: theme,
              onTheme: changeTheme,
              onClose: function () { setPanelOpen(false); }
            })
          );
        }

        function apply(ctx) {
          ctx.slots.inject("conversation.input.dock", () =>
            ctx.slots.register({
              name: "conversation.input.dock",
              id: "weian-armor:badge",
              order: 30
            }, ArmorDock)
          );
        }

        exports.name = "weian-armor";
        exports.inject = inject;
        exports.apply = apply;
        return module.exports;
      }
    });
  } catch (err) {
    console.warn('[AI Client Sandbox] weian-armor runtime error:', err);
  }
})();
