---
title: "OpenClaw 完整使用教程"
difficulty: advanced
roles: [programmer, developer]
type: guide
duration: 30min
tools: [openclaw]
tags: [OpenClaw, 个人代理, Agent, 养龙虾, 自托管]
---

# OpenClaw 完整使用教程

> **官方资源**: [官网](https://openclaw.ai) · [官方文档](https://docs.openclaw.ai) · [GitHub](https://github.com/openclaw/openclaw)
>
> **分类**: 个人代理 | 自托管 | 开源
>
> **提示**: 版本更新很快，命令和版本要求以官方文档为准。

## 📖 简介

**OpenClaw**（国内俗称「龙虾」）是一个开源的**个人 AI 代理**：它跑在你自己的电脑、家用服务器或云主机上，通过你已经在用的聊天软件（Telegram、WhatsApp、Discord、Slack 等）接收指令，然后真正去**做事**，而不只是回答问题。

它能做的事包括：管理邮件和日历、浏览网页、总结 PDF、定时执行任务、调用各种技能完成多步骤工作。官方的说法是「Your assistant. Your machine. Your rules.」

**它不是什么**
- 不是一个模型。它本身没有「脑子」，要接入大模型（如 Claude、GPT、DeepSeek 等）才能工作。
- 不是「在本地部署 Claude」的工具。数据和运行环境在你自己的机器上，但推理仍然由你选择的模型服务完成。
- 不是给普通用户开箱即用的消费级产品。作者自己也说过，它需要认真配置才安全，更适合有技术基础的人。

## 🕰️ 来历

| 时间 | 事件 |
|---|---|
| 2025 年 11 月 | 奥地利开发者 Peter Steinberger 的周末项目，最初叫 Warelay，后改名 Clawdbot |
| 2026 年 1 月 | 因与 Claude 名字太像被 Anthropic 提出商标异议，改名 Moltbot；1 月 30 日定名 OpenClaw |
| 2026 年 1–3 月 | GitHub 星标两个月破 10 万，3 月初约 24.7 万；催生了让 AI 互相发帖的社交网站 Moltbook |
| 2026 年 3 月 | 国内掀起「养龙虾」热潮，腾讯、字节、阿里、百度、小米等纷纷推出自家版本 |

更完整的背景见 [AI发展史](../../../0-start-here/ai-history.md)。

## ✨ 核心概念

| 概念 | 说明 |
|---|---|
| **Gateway（网关）** | 常驻后台的主进程，负责连接聊天软件、调用模型、执行任务。默认监听本机 `18789` 端口 |
| **Channel（频道）** | 你和它对话的入口：Telegram、WhatsApp、Discord、Slack、Teams 等 |
| **Skill（技能）** | 可复用的做事方法，可以自己写，也可以从社区技能库 ClawHub 安装 |
| **Memory（记忆）** | 持久记忆，能记住你几周前说过的事和你的习惯 |
| **模型** | 它的「大脑」。onboarding 时可复用你已有的 Claude Code、Codex CLI 登录或 API Key |

## 🚀 安装

### 前置要求

- Node.js：官方当前要求 24.16.0+（24.x），或 26.1.0+，推荐 Node 26。具体版本以[官方文档](https://docs.openclaw.ai/getting-started)为准
- 一个可用的模型：已有的 Claude Code 或 Codex CLI 登录，或某家模型的 API Key
- macOS、Linux 或 Windows（Windows 可用原生 Windows Hub 应用、PowerShell 安装器或 WSL2）

### 方式一：一条命令试用

```bash
npx openclaw@latest
```

选择 **Quick start**，它会自动找到你已有的模型登录或 Key，验证可用后保存配置并打开网页控制台。

### 方式二：安装脚本（推荐长期使用）

```bash
# macOS / Linux
curl -fsSL https://openclaw.ai/install.sh | bash
```

```powershell
# Windows (PowerShell)
iwr -useb https://openclaw.ai/install.ps1 | iex
```

脚本会检测系统、需要时安装 Node、安装 OpenClaw，并自动启动引导向导。

> 安全提示：`curl | bash` 会直接执行远程脚本。建议先打开脚本地址看一眼内容，再决定是否运行。

### 方式三：npm 安装

```bash
npm install -g openclaw@latest
openclaw onboard --install-daemon
```

npm 12 默认会拦截包的安装脚本，需要加 `--allow-scripts=openclaw`，具体见[官方安装页](https://docs.openclaw.ai/install/)。

### 让网关常驻后台

```bash
openclaw gateway install
openclaw gateway start
```

macOS 会装成 LaunchAgent，Linux 是 systemd 用户服务，Windows 是计划任务。

### 验证

```bash
openclaw gateway status   # 应看到网关监听 18789 端口
openclaw dashboard        # 打开网页控制台
```

## 💬 接入聊天软件

官方建议**先接 Telegram**：只需要一个 Bot Token，不用装额外插件，最快跑通。

```bash
openclaw channels add --channel telegram --token <你的 bot token>
openclaw channels status --probe
```

不带参数运行 `openclaw channels add` 会弹出列表让你选。WhatsApp 需要扫码配对，并在磁盘上保存更多状态，建议跑通 Telegram 后再接。

## 🧰 常用命令

| 命令 | 作用 |
|---|---|
| `openclaw` | 打开终端界面 |
| `openclaw dashboard` | 打开网页控制台 |
| `openclaw configure` | 修改配置 |
| `openclaw onboard --classic` | 经典分步向导，可单独配置模型、频道、技能 |
| `openclaw gateway status` | 查看网关状态 |
| `openclaw channels status --probe` | 检查频道连通性 |
| `openclaw security audit` | **安全体检**，检查配置是否偏离安全默认值 |

## 🔐 安全：这一章不要跳过

OpenClaw 能读写文件、收发邮件、操作浏览器，权限很大，所以安全问题被反复点名。Palo Alto Networks 把它概括为「致命三要素」：**能访问私有数据、会接触不可信内容、能对外通信，同时还有记忆**。国内监管和安全机构也提示过四类风险：提示词注入、误操作删除、插件（技能）投毒、软件漏洞。

**务必做到**

1. **用单独的电脑或云主机**，不要装在存着重要资料的主力机上。
2. **定期运行** `openclaw security audit`，按提示修复。
3. **网关保持默认的本机监听**，不要随意暴露到公网；确需暴露时参考官方的暴露检查清单，并开启认证。
4. **谨慎装技能**：社区技能库里有恶意技能，安装前先看源码和权限。
5. **最小授权**：邮箱先只给读权限，需要发信、付款等敏感操作时让它先问你。
6. **一个网关只给互相信任的人用**：官方明确说它不是为互相敌对的多用户设计的。
7. **保持更新**：新版本里常有安全修复。
8. **先拿不重要的东西试**：别一上来就把重要文件和账号交给它。

## 🇨🇳 国内的几种用法

原版安装门槛高、卸载也不容易，国内各家推出了「开箱即用」的封装版本，一般接入 DeepSeek、Kimi、MiniMax、GLM 等国产模型：

- 腾讯：WorkBuddy 等，可接入企业微信和 QQ
- 字节：火山引擎 ArkClaw、扣子
- 阿里：CoPaw、Team 版 HiClaw
- 此外百度、小米、京东、美团等也有对应产品

选择建议：**只是想尝鲜**，用大厂封装版，安装成本低、权限隔离做得更多；**想深入研究或二次开发**，再用原版。具体产品和价格变化很快，请以各家官网为准。

## ❓ 常见问题

### Q1：必须有 GPU 吗？
不需要。OpenClaw 本身是个轻量的网关程序，推理由你接入的模型服务完成。

### Q2：费用怎么算？
软件免费开源，你只需要为所用模型的调用付费。因为它会反复调用模型执行任务，token 消耗可能很大，建议先设好用量上限。

### Q3：和 Claude Code、Codex 有什么区别？
Claude Code、Codex 是面向编程的代理，主要在终端和代码仓库里干活；OpenClaw 是通用的个人代理，常驻后台，通过聊天软件随时接收各种任务（邮件、日历、网页、定时任务等）。两者也可以配合：OpenClaw 可以复用你已有的 Claude Code 或 Codex 登录作为模型来源。

### Q4：它和 Hermes Agent 有什么区别？
都是个人代理。Hermes 的特点是「自学习」：做完任务后会把经验总结成技能，越用越顺手。详见 [Hermes Agent](../hermes/README.md)。

### Q5：装完出问题怎么办？
1. 先运行 `openclaw gateway status` 看网关是否在跑
2. 运行 `openclaw channels status --probe` 检查频道
3. 运行 `openclaw security audit` 看配置有无问题
4. 去官方文档和 GitHub Issues 搜索

## 🔗 相关阅读

- [AI发展史](../../../0-start-here/ai-history.md)：OpenClaw 在整条时间线上的位置
- [Agent Skills 元指南](../../agent-skills-guide.md)：技能是什么、怎么写
- [Harness 工程](../../../1-understand-ai/ai-engineering-paradigms/harness-engineering/README.md)：为什么要给 Agent 设计环境和边界
- [Hermes Agent](../hermes/README.md)

---

**温馨提醒**：它是一个强大的工具，也是一个需要谨慎对待的工具。装之前先想清楚：你愿意让一个 AI 在你的机器上拥有多大的权限？
