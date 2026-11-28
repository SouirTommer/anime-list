<script setup lang="ts">
import { ref } from 'vue'
import type { AnimeItem } from '../data/anime'

const props = defineProps<{ item: AnimeItem }>()

const imgError = ref(false)

const ratingClass: Record<string, string> = {
  '夯爆了': 'bg-[#ff9900] text-black',
  '頂級': 'bg-[#ffe600] text-black',
  '人上人': 'bg-white text-black',
  'NPC': 'bg-[#3a424e] text-[#d7dee6]',
}
</script>

<template>
  <article class="flex flex-col overflow-hidden rounded-2xl border border-[#2b333f] bg-[#1c222a]">
    <div class="relative aspect-[2/3] overflow-hidden bg-[#2b333f]">
      <img
        v-if="props.item.cover && !imgError"
        :src="props.item.cover"
        :alt="`${props.item.title} 封面`"
        loading="lazy"
        class="h-full w-full object-cover"
        @error="imgError = true"
      />
      <div
        v-else
        class="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#355070] to-[#1c222a] p-3 text-center text-[17px] leading-snug font-extrabold"
      >
        {{ props.item.title }}
      </div>
    </div>
    <div class="flex flex-col gap-2 p-3">
      <h3 class="min-h-[2.6em] text-sm leading-snug font-bold sm:text-[15px]">{{ props.item.title }}</h3>
      <div class="flex items-center justify-between gap-2">
        <span class="text-[13px] text-[#aeb8c2]">{{ props.item.season }}</span>
        <span :class="['rounded-full px-2.5 py-0.5 text-[13px] font-bold', ratingClass[props.item.rating]]">
          {{ props.item.rating }}
        </span>
      </div>
      <a
        v-if="props.item.source"
        :href="props.item.source"
        target="_blank"
        rel="noopener"
        class="text-xs text-[#7fb3ff] hover:underline"
      >封面來源</a>
    </div>
  </article>
</template>
