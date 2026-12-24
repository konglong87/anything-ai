<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData, withBase } from 'vitepress'

defineProps<{ group: 'concepts' | 'styles' | 'motion' }>()
const { lang } = useData()
const en = computed(() => lang.value.startsWith('en'))
const picture = (id: string) => withBase(`/cases/work-cat/${id}.webp`)
const groups = {
  concepts: [
    ['02-tower', '公司剖面图', 'Office cutaway'], ['04-doomsday', '末日大睡', 'Doomsday nap'], ['07-fusion', '融合海报', 'Combined poster'],
    ['06a-sleep', '大睡', 'The nap'], ['06b-corrected', '大崩', 'The crash'], ['06c-wok', '大背锅', 'The blame']
  ],
  styles: [
    ['A', '水墨山水', 'Ink landscape'], ['B', '灾难电影', 'Disaster movie'], ['C', '极简手绘', 'Crayon sketch'],
    ['D', '上下双世界', 'Split worlds'], ['E', '复古生存指南', 'Survival guide'], ['F', '赛博修仙', 'Cyber fantasy']
  ]
}
const pose = ref(1)
const last = 9
const position = computed(() => `${(pose.value - 1) % 3 * 50}% ${Math.floor((pose.value - 1) / 3) * 50}%`)
</script>

<template>
  <div v-if="group === 'motion'" class="motion">
    <a :href="picture('cat')" target="_blank" rel="noopener">
      <img loading="lazy" :src="picture('cat')" :alt="en ? 'All nine poses' : '翻身九宫格原图'" />
    </a>
    <div class="pose" :style="{ backgroundImage: `url(${picture('cat')})`, backgroundPosition: position }" />
    <label>{{ en ? 'Pose' : '拖动看翻身' }} {{ pose }} / {{ last }}
      <input v-model.number="pose" type="range" min="1" :max="last" />
    </label>
  </div>
  <div v-else class="gallery">
    <a v-for="[id, zh, title] in groups[group]" :key="id" :href="picture(id)" target="_blank" rel="noopener">
      <img loading="lazy" :src="picture(id)" :alt="en ? title : zh" width="1024" :height="id.startsWith('06') ? 1024 : 1536" />
      <span v-if="group === 'styles'">{{ id }} · </span>{{ en ? title : zh }}
    </a>
  </div>
</template>

<style scoped>
.gallery, .motion { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px 12px; margin: 20px 0; }
.gallery a { text-align: center; text-decoration: none; font-size: 14px; }
.gallery a:hover { text-decoration: underline; }
img { width: 100%; height: auto; border-radius: 6px; margin-bottom: 4px; }
.motion { grid-template-columns: 1fr 1fr; gap: 12px; }
.motion img { margin: 0; }
.pose { aspect-ratio: 1; background-size: 300% 300%; border-radius: 6px; }
label { display: flex; align-items: center; gap: 16px; grid-column: 1/-1; font-size: 14px; }
input { flex: 1; min-width: 0; accent-color: var(--vp-c-brand-1); cursor: pointer; height: 38px; }
@media (max-width: 540px) { .gallery { gap: 10px 6px; } .gallery a { font-size: 12px; line-height: 1.5; } }
</style>
