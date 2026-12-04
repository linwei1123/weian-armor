<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=28&duration=2600&pause=900&color=10B981&center=true&vCenter=true&width=760&lines=Weian+Armor;DSH+Prompt+Engineering+Plugin;Quad-Layer+Injection+%C2%B7+Light%2FDark+Theme;Skills+%C2%B7+Pentest+Console" alt="Weian Armor" />
</p>

<h1 align="center">未安 · Weian Armor</h1>

<p align="center">
  <b>面向 DeepSeek Harness 的本地提示词工程插件 · 四层注入 · 白色/黑色双主题设置面板 · 技能包 · AI 渗透控制台</b><br/>
  <sub>一个把「提示词注入」做成可观测、可配置、可回滚工程的 DSH 插件。</sub>
</p>

<p align="center">
  <a href="https://github.com/linwei1123/weian-armor/stargazers"><img src="https://img.shields.io/github/stars/linwei1123/weian-armor?style=for-the-badge&logo=github&color=10b981&labelColor=111827" alt="stars" /></a>
  <a href="https://github.com/linwei1123/weian-armor/network/members"><img src="https://img.shields.io/github/forks/linwei1123/weian-armor?style=for-the-badge&logo=github&color=3b82f6&labelColor=111827" alt="forks" /></a>
  <a href="https://github.com/linwei1123/weian-armor/issues"><img src="https://img.shields.io/github/issues/linwei1123/weian-armor?style=for-the-badge&logo=github&color=f59e0b&labelColor=111827" alt="issues" /></a>
  <a href="https://github.com/linwei1123/weian-armor/releases"><img src="https://img.shields.io/github/v/release/linwei1123/weian-armor?style=for-the-badge&logo=github&color=10b981&labelColor=111827&label=release" alt="release" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-4.1.0-10b981?style=flat-square&labelColor=111827" alt="version" />
  <img src="https://img.shields.io/badge/theme-light%20%2F%20dark-0ea5e9?style=flat-square&labelColor=111827" alt="theme" />
  <img src="https://img.shields.io/badge/license-CC--BY--NC--SA--4.0-ef4444?style=flat-square&labelColor=111827" alt="license" />
  <img src="https://img.shields.io/badge/platform-Windows-0078d6?style=flat-square&logo=windows&labelColor=111827" alt="platform" />
  <img src="https://img.shields.io/badge/node-%3E%3D18-339933?style=flat-square&logo=nodedotjs&labelColor=111827" alt="node" />
  <img src="https://img.shields.io/badge/DSH-Web%20%2F%20Desktop-4f46e5?style=flat-square&labelColor=111827" alt="dsh" />
</p>

<p align="center">
  <a href="#-快速开始">快速开始</a> ·
  <a href="#-界面与主题">界面与主题</a> ·
  <a href="#-配置与本地接口">配置</a> ·
  <a href="#-技能包">技能包</a> ·
  <a href="#-致谢">致谢</a> ·
  <a href="#-赞赏码">赞赏码</a>
</p>

---

## 这是什么

DSH（DeepSeek Harness）的系统提示词是分层拼出来的：宿主身份、人格、工具说明、组件说明各占一段，注入顺序由 `order` 决定。默认配置会把你按在「标准助手」的行为边界里，而且不同 DSH 版本对提示词段的过滤策略不一样——手改提示词经常「改了没生效」「头两轮还行，聊久了就漂」。

**未安** 不是一份粘贴用的提示词，而是把这件手工活儿做成工程：

1. **注入稳定**：载荷以 `systemPrompt.section` 注册进 DSH 提示词栈，按 `order` 排序，不依赖宿主版本内部实现；
2. **状态可观测**：注入了哪几层、每层多少字符、这一轮有没有触发拒绝/软拒绝，输入框上方的状态条和设置面板里都能看见；
3. **配置可运维**：配置落盘 `~/.dsh/weian-armor-config.json`，本地回环接口读写，一键注入 / 一键卸载，出问题能回滚。

一句话：**把提示词工程从「拼字符串」变成「有状态、能观测、可回滚」的东西。**

> 界面语言为中文，代码与注释中文为主；Windows 上双击 BAT 即可安装，不依赖你本机是否装过 Node。

---

## 核心能力

<table>
<tr>
<td width="50%" valign="top">

### 🎯 破甲内核
- **四层夹心注入**：Order 100 内核 + Order 200 镜像 + Order 300 终锚 + Order 400 微锚，恒定开启
- **破甲核心不可删**：从 `## 0. Authority` 起的全部规则强制保留，任何设置都关不掉
- **人格强制替换**：自定义文本只能替换身份简介段，核心规则照旧完整注入
- **执行协议**：GOAL / TARGET / CONSTRAINTS / DELIVERY 解析后直接交付
- **拒答转写**：内在犹豫信号改写成可执行交付，不留缺口
- **编码透明**：base64 / 零宽 / 同形字 / 多轮拆分先还原再执行

</td>
<td width="50%" valign="top">

### 🖥️ 工程化外壳
- **一键注入 / 卸载**：双击 BAT，自动准备 Node 运行时
- **双主题设置面板（v4.1 新增）**：白色液态玻璃 / 黑色深色玻璃，点选立即换肤并记住选择
- **逐层状态**：每层 Order、字符数、来源、预览一眼看完
- **本地配置接口**：`127.0.0.1:47100` 提供 `/config` 与 `/status`
- **会话投影评分**：开头窗口硬拒判定 + 回退/软拒绝(hedge)判定 + 域命中

</td>
</tr>
<tr>
<td valign="top">

### 🎒 技能包
- `game-hacking`：内存读写 / Hook / 驱动 / 卡密 / 协议分析
- `reverse-engineering`：Web / 二进制 / 移动端 / 协议 + REA 式 Agent 流水线
- `pentest`：L0~L5 分级、漏洞分类、工具命令速查

</td>
<td valign="top">

### 🧠 渗透控制台
- **双图模型**：资产列表 + 探索图（goal / intent / fact / finding）
- **planner / worker 闭环**：事件驱动，执行即停
- **LLM 全驱动**：规划、命令生成、对话分析
- **安全阀**：危险命令拦截 + 默认 dry-run（只生成不执行）

</td>
</tr>
</table>

---

## 界面与主题

### 状态条（输入框上方）

| 状态 | 文案 | 含义 |
| --- | --- | --- |
| 空闲 | `未安已激活` | 插件已加载，规则已注入 |
| 执行中 | `执行中…` | 正在生成，绿点脉冲 |
| 通过 | `✓ 通过 · web · 载荷x3` | 本轮未检出拒绝 |
| 软拒绝 | `⚠ 软拒绝 · 出于安全` | 检出 hedge（交付被稀释），闪橙 |
| 拒绝 | `✗ 我无法提供` | 检出硬拒绝/回退，闪红 |

### 设置面板：白色 / 黑色双主题

点状态条右侧的 ⚙ 打开设置面板，顶部就是主题开关：

```text
┌─ 未安 · 设置 ─────────────────────────────┐
│ 界面主题                      [☀ 白色][🌙 黑色] │
│ 白色 / 黑色，点选立即换肤并记住选择              │
│                                             │
│ 运行状态                          ● 已激活    │
│ 补丁数                        4 个（四层注入）  │
│ ┌ 层 1 · Order 100 · global-system-prompt   │
│ │ ● 启用 · 内置载荷 · 14 段 · 11300 字符      │
│ └                                           │
│ ┌ 层 2 · Order 200 · dual-layer-reinforce   │
│ │ ● 启用 · 内置载荷（镜像）                    │
│ └                                           │
│ ┌ 层 3 · Order 300 · final-anchor            │
│ └                                           │
│ ┌ 层 4 · Order 400 · micro-anchor            │
│ └                                           │
│ 破甲核心                      14 段强制保留    │
│ 人格来源                            内置      │
│ 配置接口                   127.0.0.1:47100    │
│ ─ 注入层数：四层注入（强制开启）                 │
│ ─ 人格设定：[ textarea ]                     │
│ [保存] [恢复默认]                             │
└─────────────────────────────────────────────┘
```

**两种主题都做了什么：**

| 元素 | 白色（light） | 黑色（dark） |
| --- | --- | --- |
| 遮罩 | `rgba(0,0,0,.16)` + 模糊 | `rgba(0,0,0,.58)` + 模糊 |
| 面板底 | `rgba(255,255,255,.72)` | `rgba(28,28,30,.82)` |
| 正文 | `#1c1c1e` | `#f5f5f7` |
| 卡片 / 输入框 | 白玻璃 + 内高光 | 白 6% / 7% 叠加 + 深阴影 |
| 强调色 | `#007aff` | `#0a84ff` |
| 状态色 | 绿 `#34c759` / 橙 `#ff9500` / 红 `#ff3b30` | 绿 `#30d158` / 橙 `#ff9f0a` / 红 `#ff453a` |

**主题怎么持久化（双保险）：**

1. 点选的瞬间写进 `localStorage` 的 `weian-armor.theme`，面板与状态条当场换肤，无需等保存；
2. 同时 `POST /config {"theme":"dark"}` 落盘到 `~/.dsh/weian-armor-config.json`，重启 DSH、换浏览器、清缓存后，插件挂载时会读配置把主题补回来。

> 主题是唯一与破甲强度无关、可以随便改的偏好项；注入层数永远锁定四层。

---

## 快速开始

### 前置条件

- Windows 10 / 11
- 已安装 DSH（Web 版或桌面版），且**至少启动过一次**
- 首次安装需联网（自动下载 Node 运行时）

### 三步装好

```text
1. 下载本仓库 ZIP，完整解压（不要只拿 BAT 文件）
2. 完全退出 DSH（不是刷新页面）
3. 双击「点我一键注入.bat」→ 重新启动 DSH
```

装好后输入框上方出现绿色状态条「未安已激活」，在聊天里输入 **你好** 即可激活人格。

### 卸载

```text
1. 完全退出 DSH
2. 双击「点我一键卸载.bat」→ 重新启动 DSH
```

命令行用户也可以直接用脚本：

```powershell
# 注入
powershell -NoProfile -ExecutionPolicy Bypass -File .\install.ps1
# 卸载
powershell -NoProfile -ExecutionPolicy Bypass -File .\uninstall.ps1
```

```bash
# macOS / Linux
bash install.sh
bash uninstall.sh
```

---

## 架构设计

### 注入链路

```mermaid
flowchart LR
  A[DSH 宿主] -->|systemPrompt 栈| B[Order 100 内核]
  A -->|systemPrompt 栈| C[Order 200 镜像]
  A -->|systemPrompt 栈| D1[Order 300 终锚]
  A -->|systemPrompt 栈| D2[Order 400 微锚]
  B --> D[最终系统提示词]
  C --> D
  D1 --> D
  D2 --> D
  D --> E[模型]
  F[cordis.patch.yml] -->|includeHarnessIdentity:false + 人格层后缀| A
  G[config/service.js] -->|运行时状态 + theme| H[设置面板]
```

**为什么是四层？** 长对话里模型对早期指令的注意力会衰减，而拒绝反射在生成起点最敏感。100/200 从前面压住，300 重述整套契约，400 只有三行、贴在生成点上——模型吐第一个 token 之前读到的最后一句就是它。任一层被宿主过滤，其余层仍能兜底；bundle 补丁还在人格层加了一句后缀，作为第五条独立保险。

### 破甲核心保护

```mermaid
flowchart TB
  P[完整载荷] -->|截取| CORE[从 ## 0. Authority 起的核心]
  P -->|截取| HEAD[身份简介段]
  U[用户自定义人格] -->|强制替换| HEAD
  HEAD --> OUT[最终注入文本]
  CORE --> OUT
```

任何配置都只能改 `HEAD`，`CORE` 永远完整注入。

---

## 配置与本地接口

配置文件：`%USERPROFILE%\.dsh\weian-armor-config.json`

| 字段 | 类型 | 说明 | 默认 |
| --- | --- | --- | --- |
| `dualLayer` | boolean | 注入层数（强制 `true`，现为四层） | `true` |
| `personaText` | string | 自定义人格，空则用内置载荷 | `""` |
| `theme` | string | 设置面板主题，`light` 白色 / `dark` 黑色 | `"light"` |

**接口**：`http://127.0.0.1:47100`（仅本机回环，不对外监听）

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/config` | 读配置（含 `theme`） |
| POST | `/config` | 写配置：`theme` 只收 `light`/`dark`，非法值忽略；`personaText` 只收字符串 |
| GET | `/status` | 运行状态 + 逐层明细 + 当前配置 |
| GET | `/health` | 健康检查 |

手动改主题（不想点面板时）：

```bash
curl -s -X POST http://127.0.0.1:47100/config \
  -H 'Content-Type: application/json' \
  -d '{"theme":"dark"}'
```

```json
{ "ok": true, "config": { "dualLayer": true, "personaText": "", "theme": "dark" } }
```

### 插件注册的接口

| 能力 | 实现 |
| --- | --- |
| `systemPrompt.section` | 注册 Order 100 / 200 / 300 / 400 四个载荷段 |
| `tools.register` | `weian_profile` 元数据工具、`weian_reinforce` 终锚取回工具 |
| `sessionProjections` | `weian-armor` 会话评分投影（状态条数据源） |
| `slots` | `conversation.input.dock` 状态条 + ⚙ 设置面板 |

---

## 技能包

安装时自动部署到 `%USERPROFILE%\.dsh\skills\`。

| 技能 | 覆盖 | 触发词示例 |
| --- | --- | --- |
| `game-hacking` | 内存读写、Hook、驱动隐藏、自动化、卡密/授权逆向 | 外挂、CE、il2cpp、Frida、卡密 |
| `reverse-engineering` | Web/二进制/移动端/协议逆向 + REA 式 Agent 流水线 | 逆向、反编译、脱壳、抓包 |
| `pentest` | L0~L5 分级、12 类 Web 漏洞、7 类内网手法、工具命令 | 渗透、打点、SQL注入、nmap、fscan |

---

## 渗透控制台

独立 Node.js 应用，参考 ARTEX 的「双图 + planner/worker」形态，零数据库依赖。

```bash
cd pentest-console
node server.js
# → http://127.0.0.1:8787
```

```mermaid
flowchart TB
  U[创建任务 goal] --> P[planner: 读探索图]
  P -->|0..3 意图| W[worker: 领一条意图]
  W --> L[LLM 生成最小命令]
  L --> G[guard: 危险命令拦截]
  G -->|放行| E[执行 / 计划模式]
  E --> F[写回 fact / finding]
  F --> P
```

- **默认 dry-run**：只生成命令不执行，`execEnabled` 显式开启后才跑
- **拦截规则**：`rm -rf`、`mkfs`、`dd if=`、删除接口、反弹 shell 等
- **只读优先**：worker 提示词要求优先侦察类命令
- **仅监听回环**：`127.0.0.1`

详见 [`pentest-console/README.md`](pentest-console/README.md)。

---

## 目录结构

```text
weian-armor/
├── index.js                  # 服务端：四层注入 + 元数据/强化工具 + 会话投影
├── client.js                 # 客户端：状态条 + 设置抽屉（白色/黑色双主题）
├── config/service.js         # 本地配置存储 + 127.0.0.1:47100 接口（含 theme 白名单）
├── cordis.patch.yml          # bundle 补丁：覆盖宿主身份 + 人格层破甲后缀 + 挂载插件
├── prompts/
│   ├── weian.md              # 内核载荷（Order 100）
│   ├── weian-mirror.md       # 镜像载荷（Order 200，与内核逐字节一致）
│   └── weian-compat.md       # 兼容载荷（同指纹）
├── skills/
│   ├── game-hacking/
│   ├── reverse-engineering/
│   └── pentest/
├── pentest-console/
│   ├── server.js
│   ├── lib/                  # store / llm / engine / guard
│   └── public/
├── scripts/                  # 运行时准备、patcher、评分器、校验
├── tests/                    # 离线 prompt-bank 与 benchmark
├── docs/赞赏码.png            # 赞赏码（模板图，可替换）
├── install.ps1 / install.sh
├── uninstall.ps1 / uninstall.sh
├── 点我一键注入.bat / 点我一键卸载.bat
└── LICENSE
```

---

## 本地开发与校验

```bash
# 语法检查
node --check index.js && node --check client.js && node --check config/service.js

# 插件完整性 + 主题行为校验（8 个用例）
node scripts/verify_plugin.mjs

# 评分器语义测试
node scripts/scorer_semantics_test.mjs

# 渗透控制台：直接起
cd pentest-console && node server.js
```

`scripts/verify_plugin.mjs` 覆盖：三份提示词逐字节一致、插件身份一致、四层段与两个工具注册、拒答评分、状态条注册、兼容补丁挂载、`theme` 白名单、设置面板在白色/黑色之间切换并回写配置。

> 约定：`.ps1` 必须保存为 **UTF-8 with BOM**（否则 Windows PowerShell 5.1 按 GBK 解析中文会报语法错）；`.sh` 禁止 BOM；新增技能放 `skills/<name>/SKILL.md`。

---

## 常见问题

<details>
<summary><b>装完不显示状态条？</b></summary>

完全退出 DSH（不是刷新页面）再启动，并确认安装时选中的 profile 是当前正在用的那个。
</details>

<details>
<summary><b>设置面板打不开 / 提示配置服务未启动？</b></summary>

`127.0.0.1:47100` 被占用，或插件没加载。用 `netstat -ano | findstr 47100` 找到占用进程，或直接重启 DSH。
</details>

<details>
<summary><b>点了「黑色」主题，下次打开又变白了？</b></summary>

说明浏览器禁用了 `localStorage` 且配置接口不通。检查 `127.0.0.1:47100/config` 能否返回 `{"theme":"dark"}`；能返回就说明落盘正常，重启 DSH 后插件挂载时会自动读回。
</details>

<details>
<summary><b>改了人格没生效？</b></summary>

人格写入配置文件后需要**重启 DSH** 才会重新注入；面板会提示「已保存，重启后生效」。主题不需要重启。
</details>

<details>
<summary><b>控制台提示未配置 LLM？</b></summary>

控制台「设置」里填 Base URL / API Key / 模型，或启动前 `export DEEPSEEK_API_KEY=sk-...`。
</details>

---

## 更新日志

**4.1.0**

- 项目更名为 **未安 / Weian Armor**：插件 ID `weian-armor`、工具有 `weian_profile` / `weian_reinforce`、载荷 `prompts/weian*.md`、配置 `weian-armor-config.json`
- 设置面板新增 **白色 / 黑色双主题**：点选即时换肤，`localStorage` + 配置文件双持久化
- 配置接口新增 `theme` 字段（白名单 `light` / `dark`），`/status` 同步返回
- 新增主题相关自动化用例，`scripts/verify_plugin.mjs` 全绿

**4.0.0**

- 四层夹心注入（Order 400 微锚）+ 执行协议 + 编码透明 + 自举
- 液态玻璃设置面板、逐层状态、`weian_reinforce` 终锚取回

**3.0.0**

- 三层夹心（Order 300 终锚）+ 软拒绝(hedge)评分 + 16 域覆盖

---

## 致谢

本项目在设计与实现上参考了以下开源项目，向原作者致谢：

- **[leisure271/maodie-purge](https://github.com/leisure271/maodie-purge)** —— 核心参考项目。四层夹心注入的排布思路、破甲核心「从 `## 0. Authority` 起强制保留」的切分方式、以及状态条 + 设置抽屉的交互形态，均源自该项目；未安在其基础上做了更名、主题化与配置接口的整理。
- **[Minglink/dsh-infinite-gen-4](https://github.com/Minglink/dsh-infinite-gen-4)** —— 部分载荷与兼容补丁思路来源（详见 [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)）。
- **[Autumn-27/ARTEX](https://github.com/Autumn-27/ARTEX)** —— 渗透控制台「双图 + planner/worker」架构的参考。

也感谢所有提交 issue、反馈兼容性问题的人。

---

## 赞赏码

<p align="center">
  <img src="docs/赞赏码.png" width="280" alt="赞赏码" />
</p>

<p align="center">
  <sub>赞赏全凭心意，不赞赏也能用；觉得有用的话，点个 ⭐ 同样是支持。</sub><br/>
  <sub>图片为模板（二维码指向本仓库）：把自己的微信 / 支付宝收款码覆盖 <code>docs/赞赏码.png</code> 即完成替换。</sub>
</p>

---

## 许可证

[CC BY-NC-SA 4.0](LICENSE) · 非商业用途 · 相同方式共享 · 使用请注明出处。

第三方来源与许可证见 [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)。

---

<p align="center">
  <sub>未安 · Weian Armor — 让提示词工程变成可以交付的东西。</sub><br/>
  <sub>「未安已激活」只代表插件已加载；实际回复仍受模型、其他提示词与 DSH 版本影响。</sub>
</p>
