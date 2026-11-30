<div align="center">

<img src="./build/stable_app_icon.png" width="88" alt="Stable 应用图标">

# Stable

**Claude sdk 引擎封装&自定义API 接入&多账号控制网关&办公通用个人Agent**

*Claude harness 作为 Agent 执行循环，接入API 即可使用，重点为自定义开发 UI 界面和功能*

[![Windows x64](https://img.shields.io/badge/Windows-x64-0078D4?logo=windows)](https://github.com/LLucas88/Stable/releases/latest)
[![GitHub Release](https://img.shields.io/github/v/release/LLucas88/Stable?label=Release)](https://github.com/LLucas88/Stable/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Electron](https://img.shields.io/badge/Electron-Desktop-47848F?logo=electron)](https://www.electronjs.org/)

**简体中文** · [English](./README.en.md)

[核心功能](#features) · [客户端 Tab](#client-tabs) · [快速开始](#quick-start) · [系统架构](#architecture) · [开发文档](#documentation)

</div>

---

![Stable Windows 客户端的新对话：左侧导航，中央是项目选择和任务输入框](./docs/images/stable-windows-client.png)

*Stable Windows 客户端实机截图，展示新建对话界面。*

<a name="why-stable"></a>

## 🎯 为什么用 Stable？

Stable 是面向 Windows 的开源个人办公 Agent。它用 Claude Agent SDK 运行任务，你可以接入自己的模型 API，在桌面客户端里处理项目文件、编辑交付物和编排重复任务，也可以在源码上定制界面和功能。

- **以项目为单位**：把文档、参考资料和生成的文件放在同一个工作区。
- **以文件为交付物**：在应用内打开、检查和修改生成的文件，确认后再分享。
- **把反复做的事留下来**：用 Skills 保存规则，用工作流组织步骤，用定时任务重复运行。

<a name="features"></a>

## ✨ 核心能力：从任务到交付

### 01｜在项目里完成任务，保留可检查的文件

在「对话」选择项目，添加文件，或者引用仓库里的资料和 Skill。说明要用哪些材料、要改什么、最后交付什么文件。Agent 按任务权限调用文件、脚本和浏览器等工具。运行详情会显示调用、审批和失败状态，交付文件可以从对话或项目目录打开。

### 02｜打开报告就能改，不用回到源码找位置

生成的 HTML 可以在内置浏览器里打开，点地址栏旁的铅笔进入[可视化编辑](./docs/HTML_VISUAL_EDITOR.md)。文字、样式和图片可直接改，支持撤销和另存副本。要改一段说明、重排模块或补内容，可以框选区域，用「AI 编辑」把**原 HTML、选区截图和修改要求**放进聊天草稿，由你检查后发送。

### 03｜把项目资料、任务规范和工作流分开复用

- **Skill 记录判断规则。** 把写作规范、文件命名或审核步骤写进 `SKILL.md`。放进仓库后，下次可以在对话里指定这套规则；「技能市场」用于发现和安装现成技能。
- **仓库管理输入和成品。** 「数据」管理文档表格、采集清洗脚本和加工说明；「知识库」集中管理 Markdown 业务文档；「报告」保存或导入可再次编辑、导出的 HTML 报告工程。
- **工作流固定执行顺序。** 在画布上连接「数据／知识库／脚本／Skill → AI 运算 → 输出」；可手动搭建，也可先让 AI 生成流程再检查节点。运行时查看每个节点的状态，最后点开生成的 HTML、Excel、PowerPoint 或 Markdown 文件。

### 04｜先试跑，再排进日历

在「定时」创建一次性、每日、每周或每月任务，可先点「立即运行」，再从历史核对结果和错误。**定时任务由本机 Stable 调度，完全退出客户端后不会运行。** 当前定时任务以「完全访问」权限模式执行，不等待逐项人工审批，仍受运行时工具限制。建议先在测试项目用非敏感文件跑一次，并在任务里写清输入目录、输出位置和不允许覆盖的文件。

> 本地运行指 Windows 客户端、项目文件与工具执行环境在本机。调用在线模型、网页或云服务时，请求所需的内容可能发送给相应服务。处理敏感文件前，先检查所选模型和任务权限。

<a name="client-tabs"></a>

## 🧭 客户端 Tab

左侧的「工作」用于发起任务和管理日常产物；「实验室」用于搭建工作流和连接团队设备。进入「仓库」后，还能切换四个资源 Tab。

| 位置 | Tab | 可以做什么 |
| --- | --- | --- |
| 工作 | 对话 | 选择项目、添加文件并交给 Agent 处理；查看执行记录和生成的产物。 |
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
| Skills | 查看和管理已安装的技能；在对话中选择任务需要的规范和步骤。 |
| 知识库 | 导入、搜索和预览本地 Markdown 文档，集中管理业务说明与参考资料。 |

<a name="quick-start"></a>

## 🚀 快速开始

1. 打开 [GitHub Releases](https://github.com/LLucas88/Stable/releases/latest)，在 **Assets** 里下载 **`Stable-Setup-<版本>-x64.exe`**。首次安装用 Setup，不用 Update。
2. 打开 Stable，连接可用的模型服务。例如，在「设置 → 模型连接 → ChatGPT 订阅」授权后，从聊天模型菜单里选择账号可用的模型；也可以配置兼容的自定义模型 API，或使用已有的 Stable Cloud 账号。安装包本身不提供模型额度。
3. 新建项目，添加文件，发出一条带交付要求的任务。完成后，从对话里打开生成的文件。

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
2. **多轮执行。** Claude Agent SDK 管理模型请求、工具调用和后续轮次。模型可先读取资料，再根据工具返回的结果选择下一步，最后生成交付文件。SDK 支持流式输出、兼容会话恢复和上下文压缩。会话恢复不等于自动重跑所有中断任务，也不回滚已发生的文件改动。
3. **在工具执行前检查权限。** Stable 把原生工具与通过 MCP 接入的工具交给执行引擎；调用前检查工具、目录和当前授权。手动对话可选「请求批准」「帮我批准」或「完全访问」。终端命令的权限边界与文件工具不同，具体见[原生 Bash 与权限说明](./docs/CLAUDE_NATIVE_BASH.md)。
4. **推理按连接路由，产物回到本机。** 选 ChatGPT 订阅时，本机桥接将模型请求转换为 OpenAI Responses 协议；选 Stable Cloud 或其他已配置的服务时走对应模型路由。工具状态、结果和文件入口回到客户端，可以直接打开报告检查，也能回到同一会话继续修改。

**Claude Agent SDK、Claude 模型与 Codex 是三个不同概念。** 当前桌面版使用 Claude Agent SDK 作为主执行引擎，可以按连接使用其他模型；「数据导入 → Codex」读取已有的本地 Codex 会话，不是第二个执行引擎。

<a name="documentation"></a>

## 📚 开发文档

- [源码结构](./docs/ARCHITECTURE.md)：前端、Electron 主进程和数据导入模块。
- [HTML 可视化编辑](./docs/HTML_VISUAL_EDITOR.md)：如何修改报告、框选 AI 编辑和另存副本。
- [ChatGPT 订阅接入](./docs/chatgpt-subscription.md)：授权、模型选择与额度说明。
- [Windows 打包与验证](./.github/workflows/release.yml)：发布流水线和构建依赖。
- [GitHub Releases](https://github.com/LLucas88/Stable/releases)：公开安装包与版本记录。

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

**Stable 是 Stable Diffusion 吗？** 不是。这里的 Stable 是 [LLucas88/Stable](https://github.com/LLucas88/Stable)，是用于文件处理和工作流自动化的 Windows 个人办公 Agent。

**可以完全离线使用吗？** 应用和工作区在本机；若任务使用在线模型或网页工具，就需要网络。

**模型调用免费吗？** 源码采用 MIT 许可证。模型服务的费用、可用模型和使用额度由所选服务及账号决定。

## 🤝 贡献与反馈

在 [Issues](https://github.com/LLucas88/Stable/issues) 发问题时，请写清 Stable 版本、Windows 版本、复现步骤和预期结果。截图、日志和示例文件请先脱敏，不要附 API Key、登录令牌或其他敏感内容。

## 📄 许可证

Stable 由 [LLucas88](https://github.com/LLucas88) 维护，源码采用 [MIT License](./LICENSE)。第三方组件和模型服务适用各自的条款。

---

<div align="center">

<strong>如果 Stable 帮你省下了重复办公的时间，欢迎给项目一颗 ⭐。</strong>

[下载 Windows 版](https://github.com/LLucas88/Stable/releases/latest) · [反馈问题或建议](https://github.com/LLucas88/Stable/issues)

</div>
