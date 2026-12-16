---
title: "GPT-6.3 Astra 实战案例：能看、能听、能一直干活的模型"
title_en: "GPT-6.3 Astra Showcase: A Model That Sees, Hears, and Keeps Working"
difficulty: intermediate
roles: [designer, programmer, student]
type: case
duration: 25min
tools: [chatgpt, codex]
prerequisites: ["4-advanced-topics/multimodal-video"]
tags: [GPT-6.3, Astra, Blender, MCP, 音频理解, 视频理解, 持久模式]
author: "konglong"
created: 2026-12-16
updated: 2026-12-16
version: 1.0
---

# GPT-6.3 Astra 实战案例：能看、能听、能一直干活的模型

> 一句话：2026-12-11 发布的 GPT-6.3 Astra 新增三件事——**原生音频理解、视频理解、持久模式**。下面的案例都围绕它们展开。

## 🤔 先搞清楚：新在哪里

| 新能力 | 通俗理解 | 对应案例 |
|---|---|---|
| 原生音频理解 | 不用先转成文字，直接"听"录音，连语气、背景噪音都能用 | 听声辨车、笔迹盲猜 |
| 视频理解 | 按需抽帧、回放、放大某几秒，并把画面和声音对上 | 笔迹盲猜、唇语、3D 复盘 |
| 持久模式（Persistent mode） | 一个任务可连续干数小时甚至超过一天，自己试错、渲染、检查 | Blender 世界构建 |

接入方式：ChatGPT 桌面端选 GPT-6.3 Astra；Codex 里用 `/model`，持久模式点推理滑块旁的 ∞；API 模型名 `gpt-6.3-astra`（Responses API，持久推理为 beta，最长 24 小时）。

## 🎬 案例 1：用 Blender MCP 从零造一个《清明上河图》

**原理**：这不是 AI 视频模型。Astra 写 Python 代码，Blender 把代码变成真实 3D 场景（形体、材质、灯光、相机），再由渲染器逐帧渲染。所以镜头可以改、画面不会"融化"。社区有人用它 3 小时做出清明上河图的世界。

**两种接法**

```bash
# 方式 1：Codex 驱动已打开的 Blender（可实时观看）
uvx mcp-for-blender setup
codex mcp add blender -- uvx mcp-for-blender

# 方式 2：无插件，脚本 + 命令行后台渲染（适合长任务）
blender -b -P scene.py
blender -b scene.blend -a
```

> MCP for Blender 是社区插件，需要 Blender 3.0+。macOS 的命令行路径是 `/Applications/Blender.app/Contents/MacOS/Blender`。

**提示词骨架（可直接改写使用）**

```text
请通过 Blender MCP，从零构建电影级 3D《清明上河图·虹桥汴河》，渲染 30 秒（24fps，720 帧）4K 多镜头巡礼视频。

美术原则：人物均为中远景背影/侧影，严禁正脸特写。
按 5 个阶段推进，每阶段完成后拍照自检，发现穿模、浮空、比例失调、过暗/过曝立即修复：
1. 大场景与地标：汴河、石堤码头、木质拱形虹桥、5–6 艘木船、两岸飞檐建筑、1 间带完整室内的酒肆
2. 道具与人物：摊位、竹筐、酒旗；18–25 个宋代人物，有步行周期、挑担、摇橹等真实动作，脚底贴合桥面
3. 材质与光影：PBR 材质、清晨暖光 + 晨雾、AgX 色彩管理、特写开景深
4. 6 机位分镜：用 Camera Marker 在时间轴切换，缓入缓出运镜
5. 自检与出片：先 960×540 低清渲代表帧；通过后 3840×2160、EEVEE Next、H.264 输出 qingming_4k.mp4，
   保存 qingming_4k.blend，用命令行 blender -b ... -a 渲完整 720 帧并监控进度，最后核对分辨率与时长
```

**为什么这个写法有效**
- 分阶段 + 每阶段自检：把"画得好"变成可检查的任务，正好利用持久模式的"自己看、自己改"。
- 先低清后高清：官方教程与社区经验都建议先渲一帧低采样测试图，修完再长渲。
- 用命令行渲长任务：避免 MCP 单次调用超时。
- 人物只做背影：主动规避模型最难做稳的部分（正脸、手部），这是常见的"控范围"技巧。

**同类案例**（均为 Blender 真 3D，非视频模型）：Sutro Baths 复原、伦敦水晶宫、《流浪地球 2》太空电梯、WALL-E（84 节履带、4K）、零素材可玩 3D 开放世界。

## 🔊 案例 2：听声辨车——给一段发动机录音，判断哪里坏了

**演示**：有人给 Codex 一段约 11 秒的车辆音频，问"这辆车有什么问题？只能依据你听到的"。模型给出"外球笼（CV 节）磨损"，并生成了带波形时间轴的 3D 零件动画；另有演示在另外 5 段录音里诊断对了 4 段，错的那段是它的第二个猜测。

**怎么复现**

```text
这是一段车辆发动机舱的录音（约 10 秒）。
只依据声音判断：
1. 给出 3 个可能故障，按可能性排序，每个写出你依据的声音特征（节奏、音调、与转速的关系）
2. 标出你最不确定的地方，以及还需要什么信息（比如是否冷车、是否转弯时出现）
3. 不要假装确定——这只是初步判断，不是维修结论
```

**要点与局限**
- 让模型输出**排序的候选**而不是唯一答案，命中率的描述更诚实。
- 有评论指出：演示视频标题里已含故障名，无法确认模型没有看到这类上下文。做测试时要隔离标题、文件名等"泄题"信息。
- 真正的维修判断仍应由实际检查或维修记录确认。

## ✍️ 案例 3：看笔迹猜画——笔尖没入镜，也能猜出写了什么

**演示**：视频里只有手和半截笔杆，纸和笔尖都在画面外，但能听到笔划过纸的沙沙声。
- 英文：多位创作者复测，模型猜出了 "Hello World"（含大小写）。
- 中文：抖音博主 Yuumi 的 10.4 秒视频，Codex 耗时约 12 分 19 秒，答出"南昌大学"，与实际一致。
- 控制实验：有人用电脑合成的书写声做纯音频测试，8 次数字猜测全部错误——说明**画面里的手部运动才是主要线索，声音是辅助**。

**原理**：画面给出笔杆摆动轨迹，声音帮助判断"哪一刻笔尖真的落纸"，再用语言常识（常见词组）收窄候选。

**可复现的提示词（来自 TechGuyver 的公开思路，已精简）**

```text
我在笔记本上写了四个英文大写单词，一行一个，中间有停顿。视频里能看到笔的尾部、听到划纸声，笔尖和纸面都在画面外。
请在本地构建一个笔迹追踪器，只用我的视频：
1. 找出 4 段书写；逐帧追踪可见笔杆；用划纸声估计落笔时刻，追踪失败处留空
2. 尝试多种笔倾角、笔尖距离、音频延迟组合，并排展示三条合理轨迹
3. 导出 replay.mp4：左边原视频，右边同步生成的笔画
4. 对每行给出候选单词排序，把最佳猜测存进 guess.txt，不确定的字母标 ?
```

**注意**：答案文本和笔画动画是两回事，文本可以对而动画画错笔顺。这类任务耗时可达数分钟到十几分钟。

## 👄 案例 4：看口型猜声音（唇语）

**演示**：国内博主归藏用无声视频测试，模型借助外部唇语识别工具，90 个汉字猜中 40 个，约 44%。

**怎么用得更靠谱**
- 同口型对应多个发音（如 b/p/m），必须配合上下文；把"主题、可能出现的词"提前告诉模型能明显提高可用性。
- 结果当作**线索**而不是转写；引用任何唇语结果前，应与授权的字幕或说话人本人确认。
- 隐私提醒：读他人唇语涉及隐私，只处理你有权处理的视频。

## 🧭 怎么把这些案例变成自己的玩法

| 想做的事 | 输入 | 关键提示 |
|---|---|---|
| 判断故障/异常声 | 一段音频 | 要排序候选 + 声音依据 + 不确定处 |
| 盲猜隐藏内容 | 视频（含声音） | 让模型先写工具、可视化中间结果、再给答案 |
| 复盘视频 | 比赛/演示录像 | 让它回放某几秒、提高帧率检查细节 |
| 长时间创作 | 明确目标 + 自检标准 | 开持久模式，分阶段、先低清后高清 |

**通用三条**
1. **先给自检标准**：写清"怎样算做对"，模型才能自己迭代。
2. **要证据与置信度**：每个结论带依据，不确定就说不确定。
3. **隔离泄题信息**：测试时去掉文件名、标题、评论，避免高估能力。

## ⚠️ 诚实看待

- 以上多为社区演示，有成功筛选效应；耗时（10 分钟以上）和稳定性（唇语约 44%）离商用还有距离。
- 持久模式会消耗大量 token，先小范围试，再放大。
- 不要把声音/口型推断用于监控他人或推断隐私。

## 📚 来源

- OpenAI：[Introducing GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/)
- OpenAI API：[Using GPT-6.3](https://developers.openai.com/api/docs/guides/latest-model/gpt-6.3-astra.md)
- ChatGPT Learn：[GPT-6.3 Astra](https://learn.chatgpt.com/docs/whats-new/gpt-63-astra)
- RickAI：[GPT 6.3 builds whole worlds in Blender](https://rickai.app/resources/gpt-6-3-blender-setup/)
- Atlas Cloud：[GPT 6.3 Astra Handwriting Tests](https://www.atlascloud.ai/blog/tips/gpt-6.3-astra-handwriting)
- TechGuyver：[GPT 6.3 Astra vs. hidden handwriting](https://soulepreneur.com/posts/hidden-handwriting)
- 凤凰网科技：[GPT-6.3 Astra能盲猜笔迹、读无声唇语…](https://tech.ifeng.com/c/8yqzZ6c7fUs)
- BeatAPI：[GPT-6.3 Astra Prompt Gallery](https://beatapi.io/gpt-6-3-astra-prompts)

## 🔗 相关阅读

- [全模态与 AI 视频生成](./multimodal-video.md)
- [MCP 模型上下文协议](./mcp.md)
- [ChatGPT 使用指南](../2-choose-tools/tools/chatgpt/README.md)
