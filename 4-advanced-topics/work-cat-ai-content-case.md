---
title: "打工猫的「大睡理论」：从 AI 插画到 18 秒动态漫画"
title_en: "The Office Cat: From AI Illustrations to an 18-Second Animated Comic"
difficulty: intermediate
roles: [content-creator, designer, programmer, student]
type: case
duration: 30min
tools: [Jiuan Image, FFmpeg, Kokoro]
prerequisites: ["4-advanced-topics/multimodal-video"]
tags: [AI绘图, AI视频, 多模态, 内容创作]
author: "konglong"
created: 2026-12-24
updated: 2026-12-24
version: 1.0
---

<script setup>
import WorkCatFilm from '../.vitepress/theme/cases/WorkCatFilm.vue'
import WorkCatArt from '../.vitepress/theme/cases/WorkCatArt.vue'
</script>

# 打工猫的「大睡理论」：从 AI 插画到 18 秒动态漫画

凌晨两点，服务器里爬出一窝 BUG。警报响起，打工猫会怎么办？先看旁白版，再切回初剪版，比较第 11 秒的动作。

<WorkCatFilm />

这条短片从一句朋友圈文案开始：“AI 负责卷，人负责睡。”我们用 Jiuan Image 画角色和场景，再用 Python 分层合成。**让同一只猫从仰睡翻到侧睡**，是两版之间最值得复做的改动。

## 1. 把三句话变成三个动作

“大睡理论”“大 bug 时代”“人类背锅员”都是抽象的说法。先把它们改写成关掉声音也看得懂的动作，再安排出场顺序。

| 成片时间 | 画面 | 旁白的作用 |
| --- | --- | --- |
| 0–4.60 秒 | 机器人两手交替敲键盘 | 用“凌晨两点”交代环境，先让观众以为它很勤奋。 |
| 4.60–8.25 秒 | 甲虫从机柜空槽爬出，警报灯亮起 | 把软件里的 bug 说成刚刚诞生的虫子。 |
| 8.25–12.56 秒 | 猫抬爪、侧转，最后背对镜头 | “迅速做出反应”后停半拍，等猫翻身再揭晓答案。 |
| 12.56–18 秒 | 另一只猫背着黑锅，在文件上签字 | 先交代复盘会，最后三个字才说“背了锅”。 |

## 2. 用两轮选稿固定角色

第一轮先比较构图。点图可以放大查看：上排是公司剖面、末日场景和融合海报，下排是同一只猫的三种反应。

<WorkCatArt group="concepts" />

公司剖面图里，一根红管把楼上的 BUG 送进楼下的锅里。单张海报能把因果关系讲清楚，剪成视频却会提前透露结局。所以成片先拍键盘和机柜，把锅留到最后。

第二轮只换画风，保留白猫的黑耳、橘色额纹、黄色格子衫和蓝绳工牌。A–C 只讲“大睡理论”，D–F 把“大bug时代”也放进画面。

<WorkCatArt group="styles" />

**选稿练习：** 如果做一张朋友圈配图，哪张不用正文就能看懂？如果做视频，哪张的前景和背景容易分开？例如 D 的楼板天然分隔两个场景，E 的书名则很适合最后用特写揭晓。

## 3. 让猫翻身，而非只放大画面

把第一张睡猫当角色参考，另外画一张白底动作表。左边是整张图，右边是选中的姿势。拖动滑块，观察脸、前爪和尾巴分别在哪一格转过去。

<WorkCatArt group="motion" />

下面是动作提示词的简化版。用自己的角色练习时，替换第一句里的外观描述即可。

```text
参考图中的白胖猫：黑耳、橘色额纹、黄黑格子衫、蓝绳工牌。
同一镜头、同一比例，纯白背景，3×3 等分，不画网格线或文字。
从左到右、从上到下，画一次连续翻身的九个不同姿势：
第一行仰睡、抬爪、向右转；第二行侧身、蜷起、转向远处；
第三行露出后背、往被子里缩、背对镜头睡稳。
每格保留完整轮廓和白边，不画床和房间。
```

合成时，把九张姿势的**下边缘对齐床面**，不要按每张图的中心对齐。猫蜷起来以后变矮了，按中心对齐会像是浮离床垫。成片从 10.87 秒开始换姿势，最后一格停住，让观众看清它又睡着了。

另外两个镜头不需要九格：机器人只拆出两只手，交替抬起和落下；甲虫单独画在白底上，抠出后从机柜黑洞里由小变大，错开出场时间。

## 4. 用停顿讲笑话

用 [Kokoro ONNX](https://github.com/thewh1teagle/kokoro-onnx) 分句合成中文旁白。把“迅速做出反应”和“翻了个身”分成两条音频，就能单独调整中间的留白。试着用纪录片的语气念一遍：

> 凌晨两点。人工智能还在写代码。短短几秒，一窝新鲜的虫子，诞生了。<br>
> 警报响起。打工猫迅速做出反应。<br>
> 翻了个身。<br>
> 而没睡着的那只，在第二天的复盘会上，背了锅。

## 5. 导出自己的配乐版

想直接剪辑，可以在页首选择「无声版」并下载。想练习移除音轨，先下载「旁白版」，在下载目录用 [FFmpeg](https://ffmpeg.org/ffmpeg.html) 执行：

```bash
ffmpeg -i work-cat-narrated.mp4 -map 0:v:0 -c:v copy -an -movflags +faststart my-silent.mp4
ffprobe -v error -show_entries stream=codec_type,width,height,nb_frames -of compact my-silent.mp4
```

网页练习版是 **720 × 1280、30 帧/秒**。检查结果应只有一路 `video`，共 540 帧，没有 `audio`。再看一遍第 11 秒：如果去掉声音仍能看出猫翻了身，这个动作就讲清楚了。

返回[全模态与 AI 视频生成](./multimodal-video.md) · [内容创作者指南](../roles/content-creator/README.md)
