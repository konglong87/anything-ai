<script setup lang="ts">
import { withBase } from 'vitepress'
import type { TimelineItem } from './ai-history-data'

defineProps<{ items: TimelineItem[] }>()

const tagText: Record<string, string> = {
  cn: '中国视角',
  open: '开源',
  unofficial: '非官方'
}
</script>

<template>
  <ol class="ai-timeline">
    <template v-for="(item, i) in items" :key="i">
      <li v-if="item.era" class="era">{{ item.era }}</li>
      <li v-else class="event">
        <span class="when">{{ item.when }}</span>
        <div class="card">
          <div class="title">
            {{ item.title }}
            <span v-for="t in item.tags" :key="t" class="tag" :class="t">{{ tagText[t] }}</span>
          </div>
          <p v-if="item.desc" class="desc">{{ item.desc }}</p>
          <p v-if="item.plain" class="plain">{{ item.plain }}</p>
          <a v-if="item.link" class="more" :href="withBase(item.link)">{{ item.linkText || '了解更多' }} →</a>
        </div>
      </li>
    </template>
  </ol>
</template>

<style scoped>
.ai-timeline {
  --line: var(--vp-c-divider);
  list-style: none;
  margin: 1.5rem 0;
  padding: 0 0 0 1.25rem;
  border-left: 2px solid var(--line);
}
.ai-timeline > li { position: relative; margin: 0; padding: 0; }
.ai-timeline > .era {
  margin: 2rem 0 1rem -1.25rem;
  padding-left: 1.5rem;
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
}
.era::before {
  content: '';
  position: absolute;
  left: -0.4rem;
  top: 0.5rem;
  width: 0.8rem;
  height: 0.8rem;
  background: var(--vp-c-brand-1);
  border-radius: 2px;
  transform: rotate(45deg);
}
.ai-timeline > .event { margin-bottom: 1rem; }
.event::before {
  content: '';
  position: absolute;
  left: calc(-1.25rem - 6px);
  top: 0.55rem;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--vp-c-bg);
  border: 2px solid var(--vp-c-brand-1);
}
.when {
  display: block;
  margin-bottom: 0.25rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
}
.card {
  padding: 0.7rem 0.9rem;
  background: var(--vp-c-bg-soft);
  border-radius: 8px;
}
.title { font-weight: 600; line-height: 1.5; }
.desc, .plain { margin: 0.3rem 0 0; font-size: 0.92rem; line-height: 1.65; color: var(--vp-c-text-2); }
.plain { color: var(--vp-c-text-1); font-weight: 500; }
.more { display: inline-block; margin-top: 0.4rem; font-size: 0.85rem; }
.tag {
  display: inline-block;
  margin-left: 0.4rem;
  padding: 0 0.45rem;
  font-size: 0.7rem;
  font-weight: 500;
  line-height: 1.5;
  border-radius: 999px;
  vertical-align: middle;
  color: var(--vp-c-text-2);
  border: 1px solid var(--vp-c-divider);
}
.tag.cn { color: #c0392b; border-color: currentColor; }
.tag.open { color: var(--vp-c-green-1); border-color: currentColor; }
.tag.unofficial { color: var(--vp-c-yellow-1); border-color: currentColor; }
@media (max-width: 640px) {
  .ai-timeline { padding-left: 1rem; }
  .ai-timeline > .era { margin-left: -1rem; padding-left: 1.4rem; }
  .event::before { left: calc(-1rem - 6px); }
}
</style>
