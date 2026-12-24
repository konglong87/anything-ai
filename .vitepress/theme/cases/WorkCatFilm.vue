<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData, withBase } from 'vitepress'

const { lang } = useData()
const en = computed(() => lang.value.startsWith('en'))
const root = withBase('/cases/work-cat/')
const cuts = [
  { id: 'narrated', zh: '旁白版', en: 'Narrated', poster: 'narrated',
    note: '留意第 11 秒：旁白说完“迅速做出反应”，猫却只翻了个身。',
    hint: 'Watch at 0:11. The narrator promises a swift response. The cat rolls over.' },
  { id: 'first-cut', zh: '初剪版', en: 'First cut', poster: 'first-cut',
    note: '对比同一时刻的上下分镜。猫的肚皮会起伏，但身体没有转向。',
    hint: 'Compare the split panels at the same moment. The cat breathes but never turns.' },
  { id: 'silent', zh: '无声版', en: 'Silent', poster: 'narrated',
    note: '保留动作和中文字幕，移除全部音轨。下载后可以自己配音或配乐。',
    hint: 'The animation and Chinese titles remain, with no audio track. Download it to add your own sound.' }
]
const current = ref(cuts[0])
const url = computed(() => `${root}${current.value.id}.mp4`)
</script>

<template>
  <div class="screening">
    <video :key="url" controls playsinline preload="none" :src="url"
      :poster="`${root}${current.poster}.jpg`" :aria-label="en ? current.en : current.zh" />
    <div class="choices">
      <strong>{{ en ? 'Three cuts, one story' : '同一个故事，三种剪法' }}</strong>
      <div class="cuts" role="group" :aria-label="en ? 'Video version' : '切换版本'">
        <button v-for="cut in cuts" :key="cut.id" type="button"
          :aria-pressed="cut.id === current.id" @click="current = cut">
          {{ en ? cut.en : cut.zh }}
        </button>
      </div>
      <p aria-live="polite">{{ en ? current.hint : current.note }}</p>
      <small>00:18 · 720 × 1280 · MP4</small>
      <a :href="url" :download="`work-cat-${current.id}.mp4`">{{ en ? `Download: ${current.en}` : `下载${current.zh}` }}</a>
      <a :href="`${root}prompts.txt`" download="work-cat-prompts.txt">{{ en ? 'Download all prompts (TXT)' : '下载完整绘图提示词（TXT）' }}</a>
    </div>
  </div>
</template>

<style scoped>
.screening { display: grid; grid-template-columns: minmax(0, 44%) 1fr; align-items: center; gap: 24px; margin: 24px 0; }
video { display: block; background: #0c1420; border-radius: 12px; aspect-ratio: 9/16; width: 100%; max-width: 288px; }
.choices { display: grid; gap: 12px; }
.choices p { margin: 0; color: var(--vp-c-text-2); }
.choices small { color: var(--vp-c-text-2); }
.cuts { display: flex; flex-wrap: wrap; gap: 6px; }
.cuts button { background: var(--vp-c-default-soft); padding: 7px 11px; font-weight: 600; border-radius: 7px; font-size: 14px; }
.cuts button[aria-pressed=true] { background: var(--vp-button-brand-bg); color: var(--vp-button-brand-text); }
.cuts button:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
@media (max-width: 600px) {
  .screening { grid-template-columns: 1fr; gap: 16px; }
  video { margin: auto; max-width: 250px; }
}
</style>
