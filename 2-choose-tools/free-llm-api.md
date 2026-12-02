---
title: "免费大模型 API 汇总：哪些能直接注册用"
title_en: "Free LLM APIs: Providers You Can Sign Up and Use"
difficulty: beginner
roles: [everyone, programmer]
type: tool-reference
duration: 10min
tools: [deepseek, claude]
tags: [免费API, 大模型, 注册, OpenAI兼容, API Key]
author: "konglong"
created: 2026-12-02
updated: 2026-12-02
version: 1.0
---

# 免费大模型 API 汇总：哪些能直接注册用

> 一句话：想先试试大模型 API 又不想花钱？下面这些平台注册后就有免费模型或免费额度，大多支持 OpenAI 兼容接口，换个 `base_url` 和 Key 就能用。

::: warning 先看这里
- 免费政策变化很快。本页根据 [free-AI-free-token](https://github.com/konglong87/free-AI-free-token) 仓库整理，**整理日期 2026-12-02**，每家的“核验日期”见表格。
- 用之前请以官方定价页为准。限时活动随时可能结束。
- 免费层一般**不保证稳定性**，有些还会**用你的数据改进产品**，或者**不允许商用**，不要提交敏感信息。
:::

## 怎么读这张表

- **免费方式**：长期免费 / 每日额度 / 一次性额度 / 限时活动 / 待核验
- **OpenAI 兼容**：✅ 表示官方支持 OpenAI 格式接口，大多数客户端（Cherry Studio、Claude Code 转接、Codex、OpenCode 等）都能直接接
- **详细资料**：每家的模型清单、接入地址、客户端配置教程，都在仓库对应目录

## 长期免费 / 每日额度

| 供应商 | 免费方式 | 代表模型 | OpenAI 兼容 | 注意 | 核验 | 链接 |
| --- | --- | --- | --- | --- | --- | --- |
| 智谱 GLM | 标「免费」的 Flash 模型，未写截止日期 | `glm-4.7-flash`、`glm-4.6v-flash`、`cogview-3-flash` | ✅ | 文本、看图、生图、视频都有免费款 | 2026-06-25 | [注册](https://bigmodel.cn/) · [详情](https://github.com/konglong87/free-AI-free-token/tree/main/providers/zhipu-glm) |
| 硅基流动（国内站） | 标「免费」的小模型，限速免费 | `Qwen/Qwen3-8B`、`THUDM/GLM-Z1-9B-0414` | ✅ | 不用绑卡；模型可能随时下线 | 2026-11-26 | [注册](https://cloud.siliconflow.cn) · [详情](https://github.com/konglong87/free-AI-free-token/tree/main/providers/siliconflow) |
| OpenRouter | 带 `:free` 后缀的模型，每天 50 次（买满 10 credits 后 1,000 次） | `*:free` 系列 | ✅ | 免费模型名单常变 | 2026-11-26 | [注册](https://openrouter.ai/) · [详情](https://github.com/konglong87/free-AI-free-token/tree/main/providers/openrouter) |
| Google AI Studio（Gemini） | 永久免费层，按项目限流 | `gemini-4-hydrogen`、`gemini-3.8-flash` | ✅ | 中国大陆不在支持地区；免费层数据会用于改进产品 | 2026-11-26 | [注册](https://aistudio.google.com) · [详情](https://github.com/konglong87/free-AI-free-token/tree/main/providers/google-ai-studio) |
| Cloudflare Workers AI | 每天 10,000 Neurons | `@cf/openai/gpt-oss-120b`、`@cf/google/gemma-4-26b-a4b-it` | ✅ | 要账号 ID + API Token；超额返回 429，不扣费 | 2026-11-26 | [注册](https://dash.cloudflare.com) · [详情](https://github.com/konglong87/free-AI-free-token/tree/main/providers/cloudflare-workers-ai) |
| Cohere | Trial Key 永久免费，每月 1,000 次 | `command-a-03-2025`、`command-a-vision-07-2025` | ✅ | **不得商用** | 2026-11-26 | [注册](https://dashboard.cohere.com/api-keys) · [详情](https://github.com/konglong87/free-AI-free-token/tree/main/providers/cohere) |

## 一次性额度

| 供应商 | 免费方式 | 代表模型 | OpenAI 兼容 | 注意 | 核验 | 链接 |
| --- | --- | --- | --- | --- | --- | --- |
| 火山方舟（豆包） | 新用户每个模型一次性额度（官方示例 50 万 token） | `doubao-seed-2-1-lite-260915` | ✅ | Coding Plan 是付费订阅，不算免费 | 2026-11-26 | [注册](https://ark.volcengine.com/region:cn-beijing/apikey) · [详情](https://github.com/konglong87/free-AI-free-token/tree/main/providers/volcengine-ark) |
| 科大讯飞星火 | 限时赠送 10 亿 tokens | `spark-x2.6` | ✅ | 领取资格以活动规则为准 | 2026-10-29 | [领取](https://maas.xfyun.cn/) · [详情](https://github.com/konglong87/free-AI-free-token/tree/main/providers/iflytek-spark) |
| Cerebras | $5 试用额度，30 天过期 | `gpt-oss-120b`、`qwen-3.8-27b` | ✅ | **要绑支付方式**（官方称不扣费） | 2026-11-26 | [注册](https://cloud.cerebras.ai) · [详情](https://github.com/konglong87/free-AI-free-token/tree/main/providers/cerebras) |

## 限时活动

| 供应商 | 免费方式 | 代表模型 | OpenAI 兼容 | 注意 | 核验 | 链接 |
| --- | --- | --- | --- | --- | --- | --- |
| TokenRouter | 带 `-free` 后缀的模型 $0 | `deepseek/deepseek-v4.1-flash-1017-free` | ✅ | 节日优惠，随时可能停；并发不保证 | 2026-12-02 | [注册](https://www.tokenrouter.com/) · [详情](https://github.com/konglong87/free-AI-free-token/tree/main/providers/tokenrouter) |
| 商汤 SenseNova | 公测期间基础模型免费 | `deepseek-flash`、`kimi-k3`、`glm-5.2` | ✅ | 能免费用 Kimi K3、GLM-5.2 | 2026-10-04 | [注册](https://www.sensenova.cn/) · [详情](https://github.com/konglong87/free-AI-free-token/tree/main/providers/sensenova) |
| LG EXAONE | 技术验证模型免费开放，期限未公布 | `k-exaone_v2.5` | ✅ | 需要申请 | 2026-11-16 | [申请](https://docs.exaone.ai) · [详情](https://github.com/konglong87/free-AI-free-token/tree/main/providers/lg-exaone) |

## 待核验（有免费模型，但条件还没确认）

| 供应商 | 代表模型 | 说明 | 链接 |
| --- | --- | --- | --- |
| Agnes AI | `agnes-3.0-flash`、`agnes-image-2.5-flash` | 定价页显示图片模型免费、视频模型限时免费 | [详情](https://github.com/konglong87/free-AI-free-token/tree/main/providers/agnes) |
| B.AI | `DeepSeek-V4-Flash`、`Hy3` | Key 页面标「赠送」的模型 | [详情](https://github.com/konglong87/free-AI-free-token/tree/main/providers/b-ai) |
| NVIDIA NIM | `z-ai/glm-5.2`、`qwen/qwen3.5-397b-a17b` | 开发者计划成员可免费用于原型验证 | [详情](https://github.com/konglong87/free-AI-free-token/tree/main/providers/nvidia-nim) |
| Groq | `openai/gpt-oss-120b`、`moonshotai/kimi-k2-instruct` | 免费模型与限流待复核 | [详情](https://github.com/konglong87/free-AI-free-token/tree/main/providers/groq) |
| ModelScope | `MiniMax/MiniMax-M2.5`、`qwen-qwen3-5-27b` | 免费模型与限流待复核 | [详情](https://github.com/konglong87/free-AI-free-token/tree/main/providers/modelscope) |
| AI21 Labs | `jamba-large-1-7`、`jamba-mini-2` | 确认 2 个免费模型，待官方复核 | [详情](https://github.com/konglong87/free-AI-free-token/tree/main/providers/ai21-labs) |

## 怎么选

- **在国内、想马上能用**：智谱 GLM、硅基流动，注册就行，不用绑卡。
- **想试最新的大模型**：SenseNova（Kimi K3、GLM-5.2）、TokenRouter（DeepSeek V4.1 Flash），但都是限时活动。
- **想一个 Key 试很多模型**：OpenRouter 的 `:free` 系列。
- **在海外**：Google AI Studio、Cloudflare Workers AI、Cohere。
- **要接到 Claude Code / Codex / OpenCode**：每家目录下的 `integrations/` 有配置教程。

## 相关阅读

- [中国大模型格局 2026](./china-llm-landscape-2026.md)
- [AI 编程 Agent 2026](./ai-coding-agents-2026.md)
- [free-AI-free-token 仓库：免费大模型合计](https://github.com/konglong87/free-AI-free-token/blob/main/docs/free-models.md)
