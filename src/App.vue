<script setup lang="ts">
import { computed, ref } from 'vue'
import AnimeCard from './components/AnimeCard.vue'
import { animeList, type Rating } from './data/anime'

const ratingOrder: Record<Rating, number> = { '夯爆了': 0, '頂級': 1, '人上人': 2, 'NPC': 3 }
const ratings = Object.keys(ratingOrder) as Rating[]
const seasons = [...new Set(animeList.map((x) => x.season))]

const query = ref('')
const seasonFilter = ref('')
const ratingFilter = ref('')
const sortBy = ref<'season' | 'rating' | 'title'>('season')

const stats = computed(() => {
  const byRating = new Map<Rating, number>()
  for (const item of animeList) byRating.set(item.rating, (byRating.get(item.rating) ?? 0) + 1)
  return ratings.map((r) => ({ rating: r, count: byRating.get(r) ?? 0 }))
})

const filtered = computed(() => {
  const q = query.value.trim()
  const list = animeList.filter(
    (x) =>
      (!q || x.title.includes(q)) &&
      (!seasonFilter.value || x.season === seasonFilter.value) &&
      (!ratingFilter.value || x.rating === ratingFilter.value),
  )
  const sorted = [...list]
  if (sortBy.value === 'rating') {
    sorted.sort((a, b) => ratingOrder[a.rating] - ratingOrder[b.rating] || a.title.localeCompare(b.title, 'zh-Hant'))
  } else if (sortBy.value === 'title') {
    sorted.sort((a, b) => a.title.localeCompare(b.title, 'zh-Hant'))
  } else {
    sorted.sort(
      (a, b) => seasons.indexOf(a.season) - seasons.indexOf(b.season) || ratingOrder[a.rating] - ratingOrder[b.rating],
    )
  }
  return sorted
})
</script>

<template>
  <div class="mx-auto max-w-[1200px] px-3 sm:px-4">
    <header class="pt-5 pb-2 sm:pt-7">
      <h1 class="text-[26px] font-extrabold sm:text-[32px]">Anime 追番清單</h1>
      <p class="mt-2 text-[#aeb8c2]">2024–2026 新番 · 附封面圖查閱 · 資料來源：Google 試算表「Anime」</p>
      <div class="mt-3 flex flex-wrap gap-2">
        <span class="rounded-[10px] border border-[#2b333f] bg-[#1c222a] px-3 py-2 text-[13px] sm:text-sm">共 {{ animeList.length }} 項</span>
        <span
          v-for="s in stats"
          :key="s.rating"
          class="rounded-[10px] border border-[#2b333f] bg-[#1c222a] px-3 py-2 text-[13px] sm:text-sm"
        >{{ s.rating }} {{ s.count }}</span>
      </div>
      <div class="mt-3 flex flex-wrap items-center gap-2">
        <span class="rounded-full bg-[#ff9900] px-2.5 py-0.5 text-[13px] font-bold text-black">夯爆了</span>
        <span class="rounded-full bg-[#ffe600] px-2.5 py-0.5 text-[13px] font-bold text-black">頂級</span>
        <span class="rounded-full bg-white px-2.5 py-0.5 text-[13px] font-bold text-black">人上人</span>
        <span class="rounded-full bg-[#3a424e] px-2.5 py-0.5 text-[13px] font-semibold text-[#d7dee6]">NPC</span>
        <span class="text-[13px] text-[#8b96a3]">評級跟試算表底色：橙＝夯爆了、黃＝頂級、粗體＝人上人、其餘＝NPC</span>
      </div>
    </header>

    <section class="sticky top-0 z-10 flex flex-wrap gap-2 bg-[#111418] py-3">
      <input
        v-model="query"
        type="search"
        placeholder="搜尋片名…"
        autocomplete="off"
        class="min-h-11 min-w-0 flex-1 basis-full rounded-[10px] border border-[#2b333f] bg-[#1c222a] px-3 text-[15px] text-[#eef1f4] sm:basis-auto"
      />
      <select v-model="seasonFilter" class="min-h-11 flex-1 basis-[calc(50%-4px)] rounded-[10px] border border-[#2b333f] bg-[#1c222a] px-3 text-[15px] text-[#eef1f4] sm:flex-none">
        <option value="">全部季度</option>
        <option v-for="s in seasons" :key="s" :value="s">{{ s }}</option>
      </select>
      <select v-model="ratingFilter" class="min-h-11 flex-1 basis-[calc(50%-4px)] rounded-[10px] border border-[#2b333f] bg-[#1c222a] px-3 text-[15px] text-[#eef1f4] sm:flex-none">
        <option value="">全部評級</option>
        <option v-for="r in ratings" :key="r" :value="r">{{ r }}</option>
      </select>
      <select v-model="sortBy" class="min-h-11 flex-1 basis-full rounded-[10px] border border-[#2b333f] bg-[#1c222a] px-3 text-[15px] text-[#eef1f4] min-[700px]:basis-auto sm:flex-none">
        <option value="season">排序：季度</option>
        <option value="rating">排序：評級（高→低）</option>
        <option value="title">排序：片名</option>
      </select>
    </section>

    <p class="text-[#aeb8c2]">顯示 {{ filtered.length }} / {{ animeList.length }} 項</p>

    <main class="mt-3 mb-10 grid grid-cols-2 gap-2.5 min-[700px]:grid-cols-[repeat(auto-fill,minmax(170px,1fr))] min-[700px]:gap-3.5">
      <AnimeCard v-for="item in filtered" :key="`${item.season}-${item.title}`" :item="item" />
      <p v-if="filtered.length === 0">沒有符合的項目。</p>
    </main>

    <footer class="pb-8 text-[13px] text-[#8b96a3]">
      <p>封面圖來自公開來源，版權屬原權利人；如有失效會自動顯示文字封面。Vue 3 + Vite + TypeScript + Tailwind CSS，經 GitHub Actions 部署至 GitHub Pages。</p>
    </footer>
  </div>
</template>
