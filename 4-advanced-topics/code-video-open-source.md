---
title: "不用视频模型也能出片：9 个代码生成视频的开源项目"
title_en: "Video Without a Video Model: 9 Open-Source Projects That Generate Film in Code"
difficulty: beginner
roles: [content-creator, designer, developer]
type: guide
duration: 30min
tools: [Claude Code, Remotion, Three.js, Manim, Blender, FFmpeg]
prerequisites: ["4-advanced-topics/multimodal-video"]
tags: [AI视频, 代码生成视频, 开源项目, Claude Skills, Remotion, Manim, Blender, 内容创作]
author: "konglong"
created: 2026-12-28
updated: 2026-12-28
version: 1.0
---

# 不用视频模型也能出片：9 个代码生成视频的开源项目

> 这 9 个项目走的是另一条路：**不调用 Sora、可灵这类视频模型，而是让编码 Agent 写出画面代码，再逐帧渲染成视频**。文字、数据、公式精确可控，改一个字不用重新抽卡，渲染成本主要是你自己的 CPU。

**先记住分工：视频模型擅长"真实感与意外性"，代码渲染擅长"准确与可复现"。** 科普图解、产品演示、数据动画、公式推导这类内容，代码路线往往比视频模型更稳、更便宜、更好改。

以下信息核对自各项目 2026-12-28 的 GitHub 仓库与 README；star 数为当日数据，功能与许可以仓库最新说明为准。

## 速查表：按需求选项目

| 项目 | 一句话定位 | 核心技术 | 适合做什么 |
| --- | --- | --- | --- |
| [teardown](#1-teardown-机械原理-3d-拆解) | 报机械名，自动建可拆解的 3D 模拟器 | Three.js + 单文件 HTML | 机械原理、结构拆解讲解 |
| [lemo-opuscar](#2-lemo-opuscar-99-种影片风格) | 99 种纯代码影片风格工具箱 | Canvas / WebGL / Blender | 有风格追求的完整短片 |
| [video-shotcraft](#3-video-shotcraft-产品宣传镜头库) | 150 个 2.5D 动效镜头 + 踩点剪辑 | Remotion | 产品宣传片、网页演示 |
| [claude-animated-shorts](#4-claude-animated-shorts-竖屏手绘小镇) | 竖屏 2D 角色 + 3D 小镇叙事短片 | Three.js + Remotion | 历史故事、叙事类短视频 |
| [explainer-video](#5-explainer-video-133-套科普模板) | 133 套科普/产品演示模板 | Three.js / Canvas | 知识科普、SaaS 发布 |
| [huashu-art-motion](#6-huashu-art-motion-36-种艺术画风) | 36 种艺术史画风 + 9 种解说语法 | Canvas / SVG | 艺术类、国风动画 |
| [earshot](#7-earshot-922-种代码拟音) | 922 种纯代码合成的拟音音效 | Python（CPU） | 给上面所有片子配音效 |
| [Manim & ManimML](#8-manim--manimml-数理与-ai-原理动画) | 高精度数学/算法/AI 原理动画 | Python | 公式推导、算法与 ML 可视化 |
| [MCP for Blender](#9-mcp-for-blender-ai-接管-blender) | 让 AI 直接操作 Blender 建模打光运镜 | Blender + MCP | 真实 3D 场景与动画 |

前 7 个多以 Claude Code / Codex 的 skill 形式安装；后 2 类是独立的 Python / 3D 工具链。

## 1. teardown：机械原理 3D 拆解

仓库：[elvarofficial/teardown](https://github.com/elvarofficial/teardown) · MIT · JavaScript

用自然语言报一个机械名（四冲程摩托发动机、机械手表、液压挖掘机臂），Agent 会把它建成**一个可交互的离线 HTML 页面**：机器在中间运转，四周面板实时读数，一个按钮展开正在工作的零件，无人操作时页面自动巡展。内置 V8 发动机、塞斯纳飞机、风力仿生兽三个完整示例。

- 逐帧录制导出 60 fps 的 MP4，配程序化音效并统一响度到 −14 LUFS。
- 依赖：Node.js 20+；录视频需 FFmpeg，配音效需 Python 3。

```bash
npx skills add elvarofficial/teardown -g -a claude-code
# 在安装的目录里执行一次：
npm install && npx playwright install chromium
```

适合"讲清楚一个东西怎么工作"。它是模拟演示，不是工程级 CAD 仿真，别拿读数当真实物理参数。

## 2. lemo-opuscar：99 种影片风格

仓库：[lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) · 混合许可（见下） · JavaScript

一套"用代码做片"的风格工具箱：**15 大类 99 种影片风格**，每种配一支完全用代码做的示例短片和独立风格页。选好风格、带上你的故事，Agent 负责导演、绘制、配乐、混音，全程无视频模型、无素材片段。

- 支持把某个风格改成自己的并保存（改配色、字体、节奏、标志性运动），也能从零新建。
- 竖屏平台可做 1080×1920 / 1080×1440；内置导演流程会逐个确认用途、平台、品牌色。
- 提供中英双语[在线风格画廊](https://lemomo-ai.github.io/lemo-opuscar/zh/)，先看示例再选。

**许可要特别注意**：代码 MIT，示例影片 CC BY 4.0，但风格文档（各 `STYLE.md`、导演指南等）是 **CC BY-NC 4.0**。作者额外授权你用这些文档**做自己的影片（含商业片、客户片）**，成片归你、无需署名；但把文档本身打包进付费产品/服务转卖，需要单独的商用授权。用它出片没问题，转卖它的风格库不行。

## 3. video-shotcraft：产品宣传镜头库

仓库：[Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) · Apache-2.0 · TypeScript

对 Claude Code 或 Codex 说一句"给我的产品做个宣传片"，它会**自动抓取真实产品页面**，用 Remotion 做动画、踩点剪辑、配音效、逐帧质检，最后交出 MP4。

- **10 大类 124 张镜头配方卡、共 150 个 2.5D 镜头**，[在线画廊](https://vincentwei1021.github.io/video-shotcraft/)可逐个预览、筛选、复制卡名。
- Motion Workbench 网页里可拖拽镜头微调，预览与最终渲染逐帧一致。
- 可一键导出**剪映（CapCut CN）可编辑草稿**：逐镜头片段、原生字幕轨、独立音效/BGM 轨（已在 macOS 剪映专业版 11.2 验证，Windows 未测）。
- BGM 节拍分析需要 `uv` 跑一次性 Python 脚本。

做产品发布、功能演示最顺手的一条，"可回剪映继续精修"是它相对纯代码方案的实用之处。

## 4. claude-animated-shorts：竖屏手绘小镇

仓库：[mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts) · MIT（代码与文档） · TypeScript

把 2D 角色放进色彩明快的 3D 小镇，配水墨描边、手绘质感、镜头虚化、滑翔运镜和进行曲配乐，做 **55–70 秒竖屏叙事短片**。全部用 Three.js 在 Remotion 里本地渲染，不用 AI 视频生成器。示例片是讲 1831 年 Broughton 大桥共振垮塌事件的 67 秒短片。

- 附带从 **20 条参考短片量化拆解**出的 `STYLE_BIBLE.md`（剧本与视觉公式）、7 份运动/景深/材质/灯光报告、1200 张参考帧拼图。
- 多个 Agent 会对照参考报告检查你的画面，最终导出 2K 成片和混音。
- 注意磁盘：每次 Remotion 打包会把 `public/`（约 1.3 GB）复制进临时目录，建议把 `REMOTION_TMP` 指到大容量盘。

参考帧仅供学习画风用，故事、角色、配音要原创。库本身不含"YouTube 187 万播放"这类可核验数据，传播数据以作者视频页为准。

## 5. explainer-video：133 套科普模板

仓库：[doorlessai/explainer-video](https://github.com/doorlessai/explainer-video) · MIT · HTML / JS

把海外千万粉科普大号的画风复刻成纯代码模板：**133 套确定性 Three.js / WebGL / Canvas 模板**，其中 100+ 套参考 Vox、Kurzgesagt、Fern、3Blue1Brown 等频道风格，另外 33 套面向 SaaS 3D 发布、CLI 演示和 Shorts。本地渲 1080p MP4，配语音、字幕和音效。

- [在线画廊](https://doorlessai.github.io/explainer-video/)可逐个试听试看、挑风格。
- 支持 Claude Code、Codex、Google Antigravity、Cursor。
- 模板是确定性的：文字、图表、数字由代码画出，不会像视频模型那样把字写崩，改一个词不用重渲整段。

做知识科普、原理讲解最对口，"文字与数据准确"是它相对视频模型的核心卖点。

## 6. huashu-art-motion：36 种艺术画风

仓库：[alchaincyf/huashu-art-motion](https://github.com/alchaincyf/huashu-art-motion) · MIT · JavaScript

让编码 Agent 把艺术史画风变成"会动的画"：**36 种艺术风格配方卡**（梵高、莫奈、敦煌壁画、古埃及壁画、浮世绘、8-bit 像素等）+ **9 种解说动画语法** + 8 类参数化片段，附解說影片的参考代码。skill 指令与多数参考文档为中文。

- 同一组角色可以"穿越"不同画风：同一只猫、同一张桌子，从 4 万年前洞穴一路变到 2026 年，35 个场景连续切换。
- 提供带旁白影片的参考实现，支持空帧/静帧检测等质检。

```bash
npx skills add alchaincyf/huashu-art-motion
```

只从 `alchaincyf/huashu-art-motion` 官方仓库安装，同名 skill 非作者发布、未经其审核。

## 7. earshot：922 种代码拟音

仓库：[Leonxlnx/earshot](https://github.com/Leonxlnx/earshot) · MIT · Python

给"听不见"的编码 Agent 配音效：你用大白话描述，它从 **922 个音效设计（384 个家族）**里挑最贴合的，现场用代码渲染一个新版本。目录里没有的，`earshot build` 能用录音片段拼出来并自评贴合度。

- **纯本地 CPU 运行**，无需音频模型、无需显卡、无需联网；可作命令行、Python 包、MCP 服务器、Claude Code 插件。
- 一键打包成套：`ui`（17 个界面音）、`game`（22）、`arcade`（16 个芯片音）、`film`（17 个动效音），整套自动对齐响度（单发峰值 −1 dBFS、瞬时不超过 −14 LUFS，可用 `--lufs` 调）。
- 合成音归你使用；部分真实感音效源自公共领域录音，逐条附 `CREDITS.md`。

```bash
npx skills add Leonxlnx/earshot                                    # agent skill
pip install "earshot @ git+https://github.com/Leonxlnx/earshot"    # 工具本体
```

PyPI 上的 `earshot` 是另一个项目，务必从 GitHub 装。它是上面 1–6 类项目的天然音效搭档。

## 8. Manim & ManimML：数理与 AI 原理动画

仓库：[ManimCommunity/manim](https://github.com/ManimCommunity/manim)（MIT）｜[helblazer811/ManimML](https://github.com/helblazer811/ManimML)（MIT） · Python

3Blue1Brown 背后的数学动画引擎。**Manim** 用 Python 精确描述公式、矢量图形、3D 曲面并渲染成动画，普通电脑免独显即可快渲；**ManimML** 在其上封装了常见机器学习概念的可视化（神经网络结构、前向/反向传播、卷积、注意力等），几行代码就能拼出一段 ML 原理动画。

- 公式、坐标、变换精确可控，是"讲清楚数学/算法/AI 原理"的事实标准工具。
- 主流 AI 对 Manim 语法很熟，让 Agent 写 Manim 脚本的成片率高于多数小众库。
- 注意 ManimML 更新停在 2024 年，新 API 兼容性以实测为准。

## 9. MCP for Blender：AI 接管 Blender

仓库：[ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender)（原名 `blender-mcp`）· GPL-3.0 · Python

通过 MCP 把 Blender 接到任意 LLM 上，让 AI **直接操作免费开源的 Blender**：写代码建模、布光、设机位、运镜、渲动画，还能拉取 Poly Haven 免费 3D 素材库、从多个角度检查场景。PyPI 包已改名为 `mcp-for-blender`，旧配置无需改动。

- 是第三方集成，与 Blender 官方基金会无关；唯一官方仓库是 `ahujasid/mcp-for-blender`，不要用其他账号分发的 ZIP。
- 许可为 **GPL-3.0**：把它嵌进自己的闭源产品有传染性约束，商用前看清义务。
- 和前面"代码画 2.5D"不同，这条路出的是**真实 3D 场景**，适合需要真实光影、体积、运镜的片子。

## 怎么选：三条判断

1. **要"真实感 + 意外惊喜"，还是要"准确 + 可复现"？** 前者选视频模型（见 [AI 视频工作流](./video-generation-workflow.md)），后者选本文的代码路线。科普、数据、公式、UI 演示基本都是后者。
2. **改一个字/一个数字的代价。** 代码路线改文本重渲一段即可；视频模型往往整段重抽。需要反复改稿的内容，代码路线长期更省。
3. **许可能不能商用。** MIT / Apache-2.0（teardown、video-shotcraft、explainer-video、earshot、Manim）最省心；lemo-opuscar 出片自由但风格库不能转卖；MCP for Blender 是 GPL-3.0，集成要谨慎。**第三方素材（音乐、字体、配音、参考帧）各有自己的许可，不随主项目开源。**

## 组合打法

这些项目可以串成一条流水线，而不是互斥单选：

- **画面**用 explainer-video / video-shotcraft / Manim 出，**音效**用 earshot 配，**3D 镜头**用 MCP for Blender 补，最后 FFmpeg 合成。
- 一套 Manim 公式动画 + earshot 界面音 + 剪映字幕，就是一条完整的知识科普短片。
- 想统一视觉风格，先用 lemo-opuscar / huashu-art-motion 定风格，再让其他工具往这个风格靠。

## 下一步

- [AI 视频工作流：从 5 秒镜头到完整短片](./video-generation-workflow.md)：视频模型路线的生成、验收与剪辑方法。
- [全模态与 AI 视频生成](./multimodal-video.md)：理解视频模型与代码渲染的分工。
- [实战：打工猫的 18 秒动态漫画](./work-cat-ai-content-case.md)：分层合成 + 代码驱动的另一种零漂移做法。
