---
title: "AI发展史"
title_en: "A Short History of AI"
difficulty: beginner
roles: [everyone]
type: concept
duration: 15min
tools: []
prerequisites: ["0-start-here/what-is-ai.md"]
tags: [AI历史, 时间线, Transformer, ChatGPT, Agent, OpenClaw]

author: "Anything-AI Team"
created: 2026-12-03
updated: 2026-12-03
version: 1.0
---

<script setup>
import { mainTimeline, hintonTimeline } from '../.vitepress/theme/ai-history-data'
</script>

# AI发展史

> 从 2017 年一篇论文，到 2026 年人人「养龙虾」，不过短短九年。看清这条线，你就知道今天的每个新词是从哪里长出来的。

**怎么读这条时间线**：每个节点都用一句话讲清「发生了什么」，带 <span style="color:#c0392b">中国视角</span> 标记的是国内的重要节点。能深入的地方都挂了站内链接。

## 🕰️ 总时间线

<AITimeline :items="mainTimeline" />

## 🧓 一条线看懂「AI教父」Hinton

整条时间线里反复出现一个名字：**Geoffrey Hinton（杰弗里·辛顿）**。2012 年的 AlexNet 是他的团队做的，GPT 背后的核心人物之一 Sutskever 是他的学生，2024 年他拿了诺贝尔物理学奖。

<AITimeline :items="hintonTimeline" />

有意思的是，这位「教父」自己反而最早站出来提醒风险。他提醒的是风险，不是要你崇拜它，这和 [对AI祛魅](./demystify-ai.md) 的态度是一致的：看清它是什么，才能用对它。

## 🔎 这九年，规律是什么

| 阶段 | 人在做什么 | 关键词 |
|---|---|---|
| 2017–2019 | 搭地基 | Transformer、预训练 |
| 2020–2023 | 学会提问 | GPT-3、ChatGPT、提示词工程 |
| 2024 | 让 AI 想一想、能连外部 | 推理模型、MCP |
| 2025 | 让 AI 动手干活 | Claude Code、Skills、Agent |
| 2026 | 设计环境、循环和团队 | Harness、Loop、OpenClaw、Bot、编排网关 |

**一句话**：人的位置一直在往上走。从「写提示词」，到「准备上下文」，到「设计环境」，到「设计循环」，现在是「管理一支 AI 团队」。

## 📚 延伸阅读

- [AI术语说人话](./ai-jargon-plain.md)：Agent、MCP、Skill 这些词的大白话
- [对AI祛魅](./demystify-ai.md)：AI 到底是什么、不是什么
- [AI工程范式](../1-understand-ai/ai-engineering-paradigms/README.md)：提示词、上下文、Harness 三层工程
- [Agent简介](../1-understand-ai/agent-intro/agent-intro.md)

> **说明**：2026 年的事件来自公开新闻与官方发布，节点日期以首次公开发布为准；DS Bot 是社区开发者的非官方项目。
