<script setup lang="ts">
import { ref } from 'vue'
import type { AnimeItem } from '../data/anime'

const props = defineProps<{ item: AnimeItem }>()
const emit = defineEmits<{ select: [item: AnimeItem] }>()

const loaded = ref(false)
const imgError = ref(false)

const ratingClass: Record<string, string> = {
  '夯爆了': 'bg-[#ff9900] text-black',
  '頂級': 'bg-[#ffe600] text-black',
  '人上人': 'bg-white text-black',
  'NPC': 'bg-[#d8d2c4] text-[#5a5546]',
}
</script>

<template>
  <article
    class="flex cursor-pointer flex-col border-[1.5px] border-[#1a1a1a] bg-white shadow-[4px_4px_0_#1a1a1a] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_#1a1a1a]"
    @click="emit('select', props.item)"
  >
    <div class="relative aspect-[2/3] overflow-hidden border-b-[1.5px] border-[#1a1a1a] bg-[#e9e2d2]">
      <div v-if="!loaded && !imgError" class="absolute inset-0 animate-pulse bg-[#e9e2d2]" />
      <img
        v-if="props.item.cover && !imgError"
        :src="props.item.cover"
        :alt="`${props.item.title} 封面`"
        loading="lazy"
        :class="['h-full w-full object-cover transition-opacity duration-500', loaded ? 'opacity-100' : 'opacity-0']"
        @load="loaded = true"
        @error="imgError = true"
      />
      <div
        v-else-if="imgError || !props.item.cover"
        class="font-serif-tc absolute inset-0 flex items-center justify-center bg-[#1a1a1a] p-3 text-center text-[17px] leading-snug font-black text-[#f6f1e7]"
      >
        {{ props.item.title }}
      </div>
      <span
        :class="[
          'absolute right-2 bottom-2 -rotate-3 border-[1.5px] border-[#1a1a1a] px-2 py-0.5 text-[13px] font-black',
          ratingClass[props.item.rating],
        ]"
      >{{ props.item.rating }}</span>
    </div>
    <div class="p-3">
      <h3 class="min-h-[2.6em] text-sm leading-snug font-bold sm:text-[15px]">{{ props.item.title }}</h3>
      <p class="mt-1 text-[13px] text-[#6b6552]">{{ props.item.season }}</p>
    </div>
  </article>
</template>
