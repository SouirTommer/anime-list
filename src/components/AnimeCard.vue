<script setup lang="ts">
import { ref } from 'vue'
import type { AnimeItem } from '../data/anime'

const props = defineProps<{ item: AnimeItem; eager?: boolean }>()
const emit = defineEmits<{ select: [item: AnimeItem] }>()

const loaded = ref(false)
const imgError = ref(false)

const ratingDot: Record<string, string> = {
  '夯爆了': 'bg-[#f97316]',
  '頂級': 'bg-[#facc15]',
  '人上人': 'bg-[#e7eef5]',
  'NPC': 'bg-[#5b728c]',
}
</script>

<template>
  <article class="group flex h-full cursor-pointer flex-col transition-transform active:scale-[0.98]" @click="emit('select', props.item)">
    <div class="relative aspect-[2/3] overflow-hidden rounded-md bg-[#151f2e] shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
      <div v-if="!loaded && !imgError" class="absolute inset-0 animate-pulse bg-[#24344d]" />
      <img
        v-if="props.item.cover && !imgError"
        :src="props.item.cover"
        :alt="`${props.item.title} 封面`"
        referrerpolicy="no-referrer"
        :loading="props.eager ? 'eager' : 'lazy'"
        :fetchpriority="props.eager ? 'high' : 'auto'"
        :class="[
          'h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]',
          loaded ? 'opacity-100' : 'opacity-0',
        ]"
        @load="loaded = true"
        @error="imgError = true"
      />
      <div
        v-else-if="imgError || !props.item.cover"
        class="absolute inset-0 flex items-center justify-center bg-[#1d2b3f] p-3 text-center text-[15px] leading-snug font-bold text-[#8ba0b5]"
      >
        {{ props.item.title }}
      </div>
    </div>
    <h3 class="mt-2 min-h-[2.5em] text-[13px] leading-snug font-medium text-[#e7eef5] group-hover:text-[#3db4f2] sm:text-sm">
      {{ props.item.title }}
    </h3>
    <div class="mt-auto">
      <p class="mt-1 flex items-center gap-1.5 text-xs whitespace-nowrap text-[#8ba0b5]">
        <span :class="['inline-block h-2 w-2 shrink-0 rounded-full', ratingDot[props.item.rating]]" />
        {{ props.item.rating }}
      </p>
      <p class="mt-0.5 text-xs whitespace-nowrap text-[#5b728c]">{{ props.item.season }}</p>
    </div>
  </article>
</template>
