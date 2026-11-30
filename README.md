<div align="center">

<img src="./build/stable_app_icon.png" width="88" alt="Stable 应用图标">

# Stable

**数据分析 & 数据可视化 Agent**

*从本地 Excel 到可核对、可编辑的 HTML 报告，把做过一次的分析变成下周还能跑的流程。*

[![Windows x64](https://img.shields.io/badge/Windows-x64-0078D4?logo=windows)](https://github.com/LLucas88/Stable/releases/latest)
[![GitHub Release](https://img.shields.io/github/v/release/LLucas88/Stable?label=Release)](https://github.com/LLucas88/Stable/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Electron](https://img.shields.io/badge/Electron-Desktop-47848F?logo=electron)](https://www.electronjs.org/)

[核心功能](#features) · [客户端 Tab](#client-tabs) · [快速开始](#quick-start) · [案例演示](#demo) · [系统架构](#architecture) · [开发文档](#documentation)

</div>

---

![Stable Windows 客户端的新对话：左侧导航，中央是项目选择和任务输入框](./docs/images/stable-windows-client.png)

*Stable Windows 客户端实机截图，展示新建对话界面。*

<a name="why-stable"></a>

## 🎯 为什么用 Stable？

做一份门店周报，往往得打开 Excel、计算周环比、找拖累增长的门店，最后再把图表和结论整理成可分享的文件。Stable 把这些步骤放进同一个桌面项目：你给出数据、分析口径和交付要求，Agent 调用工具处理，结果以文件形式返回。

- **以项目为单位**：把数据表、参考资料和生成的文件放在同一个工作区。
- **以文件为交付物**：在应用内打开报告或表格，核对数据，再把文件带走。
- **把反复做的事留下来**：用 Skills 保存规则，用工作流组织步骤，用定时任务重复运行。

**In English:** Stable is an open-source AI agent for data analysis and visualization on Windows. It analyzes local files and spreadsheets, generates HTML reports, and supports recurring workflows. Its agent runs on the desktop; model inference may use an online service.

<a name="features"></a>

## ✨ 核心能力：从一张表到一份可复用的经营报告

### 01｜在项目里算出结果，保留可核对的文件

在「对话」选项目，添加 Excel，或者引用仓库里存好的数据、资料和 Skill。你可以把验收要求写进同一条任务：对比哪两个周期、按什么口径算、找出哪些门店在拉动或拖累增长、最后交付什么文件。Agent 根据任务使用文件、脚本等工具，结果回到对话和项目目录。查看运行详情能分辨它执行了什么工具、在哪里等审批、哪一步失败；打开报告再对照源表检查，才能确认数字和结论。

### 02｜打开报告就能改，不用回到源码找位置

生成的 HTML 可以在内置浏览器里打开，点地址栏旁的铅笔进入[可视化编辑](./docs/HTML_VISUAL_EDITOR.md)。文字、样式和图片可直接改，支持撤销和另存副本。若要换图表逻辑、改一段归因或在空白位置加内容，可以框选区域，用「AI 编辑」把**原 HTML、选区截图和修改要求**放进聊天草稿，由你检查后发送。比如框选趋势图，要求改为两周叠加，并保留原始 Excel 和上方指标卡。

### 03｜把业务规则、数据准备和交付格式分开复用

- **Skill 记录判断规则。** 例如把「自然周从周一开始、缺数不按 0 算、分别列出增幅和绝对贡献」写进 `SKILL.md`。放进仓库后，下次可以在对话里指定这套口径；「技能市场」用于发现和安装现成技能。
- **仓库管理输入和成品。** 「数据」管理文档表格、采集清洗脚本和加工说明；「知识库」集中管理 Markdown 业务文档；「报告」保存或导入可再次编辑、导出的 HTML 报告工程。
- **工作流固定执行顺序。** 在画布上连接「数据／知识库／脚本／Skill → AI 运算 → 输出」；可手动搭建，也可先让 AI 生成流程再检查节点。运行时查看每个节点的状态，最后点开生成的 HTML、Excel、PowerPoint 或 Markdown 文件。

### 04｜先试跑，再排进日历

在「定时」创建一次性、每日、每周或每月任务，可先点「立即运行」，再从历史核对结果和错误。**定时任务由本机 Stable 调度，完全退出客户端后不会运行。** 当前定时任务以「完全访问」权限模式执行，不等待逐项人工审批，仍受运行时工具限制。建议先在测试项目用样表跑一次，并在任务里写清输入目录、输出位置和不允许覆盖的文件。

> 本地运行指 Windows 客户端、项目文件与工具执行环境在本机。调用在线模型、网页或云服务时，请求所需的内容可能发送给相应服务。处理敏感文件前，先检查所选模型和任务权限。

<a name="client-tabs"></a>

## 🧭 客户端 Tab

左侧的「工作」用于发起任务和管理日常产物；「实验室」用于搭建工作流和连接团队设备。进入「仓库」后，还能切换四个资源 Tab。

| 位置 | Tab | 可以做什么 |
| --- | --- | --- |
| 工作 | 对话 | 选择项目、添加 Excel 等文件，交给 Agent 分析；查看执行记录和生成的产物。 |
| 工作 | 定时 | 管理周期性任务，查看每次运行的状态与结果。 |
| 工作 | 仓库 | 集中管理数据、报告、Skills 和知识文档，见下表。 |
| 工作 | 技能市场 | 浏览和安装已有 Skill，用到自己的任务里。 |
| 工作 | 模板库 | 挑选和预览模板，带上需求开始新任务。 |
| 实验室 | 工作流 | 在画布上连接数据、脚本、知识和 AI 节点，运行流程并打开结果文件。 |
| 实验室 | Team | 在局域网创建 Team 或用邀请码加入，查看设备状态和成员角色。 |

| 仓库 Tab | 可以做什么 |
| --- | --- |
| 数据 | 导入文档和表格供检索，也可管理采集、清洗脚本和加工口径。 |
| 报告 | 导入、编辑或导出 HTML 报告，集中管理可复用的报告工程。 |
| Skills | 查看和管理已安装的技能；在对话中选择需要的分析规则和步骤。 |
| 知识库 | 导入、搜索和预览本地 Markdown 文档，集中管理业务说明与参考资料。 |

例如：先在「对话」里上传周报 Excel，生成后打开 HTML 核对；需要继续编辑的报告可以导入「仓库 → 报告」，相同口径每周跑一次则交给「定时」。

<a name="quick-start"></a>

## 🚀 快速开始

1. 打开 [GitHub Releases](https://github.com/LLucas88/Stable/releases/latest)，在 **Assets** 里下载 **`Stable-Setup-<版本>-x64.exe`**。首次安装用 Setup，不用 Update。
2. 打开 Stable，连接可用的模型服务。例如，在「设置 → 模型连接 → ChatGPT 订阅」授权后，从聊天模型菜单里选择账号可用的模型；也可以使用已有的 Stable Cloud 账号。安装包本身不提供模型额度。
3. 新建项目，添加文件，发出一条带交付要求的任务。完成后，从对话里打开生成的文件。

<a name="demo"></a>

## 📊 案例：从 Excel 到门店经营周报

下载 [示例销售数据（CSV）](./examples/stable-demo-sales.csv?raw=true)，用 Excel 另存为 `.xlsx` 后添加到项目，然后发送：

> 以表内日期为准，对比数据覆盖的最后两个完整自然周（周一至周日）。按门店汇总销售额、订单量和销售额周环比，找出拉动和拖累总销售额的门店。生成一份带每日销售趋势和门店贡献图的单文件 HTML 报告，标注对比日期和缺失数据，不覆盖原始 Excel。图表和样式不要依赖外部资源。

**验收参考。** 56 条模拟记录来自 4 家虚构门店。对比 2026 年 11 月 2–8 日与 11 月 9–15 日，销售额从 **119,210 元**增至 **123,410 元（+3.52%）**，订单量从 **1,386** 增至 **1,449**。看报告时先核对三个问题：

| 要回答的问题 | 样表答案 |
| --- | --- |
| 总盘发生了什么？ | 销售额增加 **4,200 元**，订单增加 **63 单**。 |
| 哪家店拉动最多，哪家店拖累最大？ | **A 店 +5,600 元**，**B 店 −4,900 元**；C 店 +2,520 元，D 店 +980 元。四店合计 +4,200 元。 |
| 下一步该查什么？ | 先查 B 店哪些日期少单，再用活动或商品明细验证原因。只有门店日汇总时，不能直接断定是哪次活动或哪款商品导致的。 |

这些是从样表复算的验收值，不是模型实测结果。实际报告还应检查对比日期、图表标签和正文数字是否一致，原表是否保持不变。

<a name="architecture"></a>

## 🏗️ 系统与 SDK 架构

Stable 把界面、任务执行、模型推理和本地文件分开。换模型不换执行引擎；有工具请求时，也不由模型服务直接访问你的 Windows 文件。

```text
React + TypeScript  ── Electron IPC ──►  Electron 主进程
                                        ├─ SQLite + 项目目录：会话、运行记录、输入和产物
                                        └─ Stable 执行适配层 → Claude Agent SDK
                                               ├─ 工具请求 → 权限检查 → 本机工具 / Stable MCP
                                               │                               └─ 文件、命令、浏览器等
                                               └─ 模型请求 → 本机协议桥 → 已配置的推理服务
```

1. **组装任务。** Electron 主进程按当前项目、文件附件、显式引用的资料和 Skill 组织输入，选定本轮的模型连接与任务权限。仓库里的素材不需要每次都一起发给模型。
2. **多轮执行。** Claude Agent SDK 管理模型请求、工具调用和后续轮次。以门店周报为例，模型可先请求读表，再算汇总，拿到工具结果后生成报告。SDK 支持流式输出、兼容会话恢复和上下文压缩。会话恢复不等于自动重跑所有中断任务，也不回滚已发生的文件改动。
3. **在工具执行前检查权限。** Stable 把原生工具与通过 MCP 接入的工具交给执行引擎；调用前检查工具、目录和当前授权。手动对话可选「请求批准」「帮我批准」或「完全访问」。终端命令的权限边界与文件工具不同，具体见[原生 Bash 与权限说明](./docs/CLAUDE_NATIVE_BASH.md)。
4. **推理按连接路由，产物回到本机。** 选 ChatGPT 订阅时，本机桥接将模型请求转换为 OpenAI Responses 协议；选 Stable Cloud 或其他已配置的服务时走对应模型路由。工具状态、结果和文件入口回到客户端，可以直接打开报告检查，也能回到同一会话继续修改。

**Claude Agent SDK、Claude 模型与 Codex 是三个不同概念。** 当前桌面版使用 Claude Agent SDK 作为主执行引擎，可以按连接使用其他模型；「数据导入 → Codex」读取已有的本地 Codex 会话，不是第二个执行引擎。

<a name="documentation"></a>

## 📚 开发文档

- [源码结构](./docs/ARCHITECTURE.md)：前端、Electron 主进程和数据导入模块。
- [HTML 可视化编辑](./docs/HTML_VISUAL_EDITOR.md)：如何修改报告、框选 AI 编辑和另存副本。
- [ChatGPT 订阅接入](./docs/chatgpt-subscription.md)：授权、模型选择与额度说明。
- [Windows 打包与验证](./.github/workflows/release.yml)：发布流水线和构建依赖。
- [GitHub Releases](https://github.com/LLucas88/Stable/releases) · [历史 README 与开发记录](https://github.com/LLucas88/Stable/blob/71de9af849096a7cf24a4b15fc7f1e621ac481cf/README.md)。

<a name="testing"></a>

## 🧪 从源码运行和测试

在 Windows 上准备 Git 和 Node.js。发布流水线使用 Node.js 24.14.0；打包所需的附加工具和运行时见上方工作流。

```powershell
git clone https://github.com/LLucas88/Stable.git
cd Stable
npm ci
npm run typecheck
npm run build
npm start
```

用 `npm test` 运行仓库测试。类型检查和构建不代替真实 Windows 安装、升级或在线模型验证。

<a name="faq"></a>

## 💬 常见问题

**支持哪些系统？** 公开安装包为 Windows x64。当前 Releases 未提供 macOS 或 Linux 安装包。

**Stable 是 Stable Diffusion 吗？** 不是。这里的 Stable 是 [LLucas88/Stable](https://github.com/LLucas88/Stable)，用于桌面文件处理、数据分析和工作流自动化。

**可以完全离线使用吗？** 应用和工作区在本机；若任务使用在线模型或网页工具，就需要网络。

**模型调用免费吗？** 源码采用 MIT 许可证。模型服务的费用、可用模型和使用额度由所选服务及账号决定。

## 🤝 贡献与反馈

在 [Issues](https://github.com/LLucas88/Stable/issues) 发问题时，请写清 Stable 版本、Windows 版本、复现步骤和预期结果。截图、日志和样表请先脱敏，不要附 API Key、登录令牌或真实经营数据。

## 📄 许可证

Stable 由 [LLucas88](https://github.com/LLucas88) 维护，源码采用 [MIT License](./LICENSE)。第三方组件和模型服务适用各自的条款。

---

<div align="center">

<strong>如果 Stable 帮你少做了一张重复的表，欢迎给项目一颗 ⭐。</strong>

[下载 Windows 版](https://github.com/LLucas88/Stable/releases/latest) · [反馈问题或建议](https://github.com/LLucas88/Stable/issues)

</div>
