<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import AnimeCard from './components/AnimeCard.vue'
import { animeList, type AnimeItem, type Rating } from './data/anime'

const ratingOrder: Record<Rating, number> = { '夯爆了': 0, '頂級': 1, '人上人': 2, 'NPC': 3 }
const ratings = Object.keys(ratingOrder) as Rating[]
const seasons = [...new Set(animeList.map((x) => x.season))]

function currentSeason(): string {
  const now = new Date()
  const yy = String(now.getFullYear()).slice(-2)
  const m = now.getMonth() + 1
  const q = m <= 3 ? 1 : m <= 6 ? 4 : m <= 9 ? 7 : 10
  const label = `${yy}年${q}月`
  return seasons.includes(label) ? label : seasons[seasons.length - 1]
}

const query = ref('')
const seasonFilter = ref(currentSeason())
const ratingFilter = ref('')
const sortBy = ref<'rating' | 'title'>('rating')
const selected = ref<AnimeItem | null>(null)
const showTop = ref(false)

const ratingChipClass: Record<string, string> = {
  '夯爆了': 'bg-[#ff9900] text-black',
  '頂級': 'bg-[#ffe600] text-black',
  '人上人': 'bg-white text-black',
  'NPC': 'bg-[#d8d2c4] text-[#5a5546]',
}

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
      x.season === seasonFilter.value &&
      (!ratingFilter.value || x.rating === ratingFilter.value),
  )
  const sorted = [...list]
  if (sortBy.value === 'title') {
    sorted.sort((a, b) => a.title.localeCompare(b.title, 'zh-Hant'))
  } else {
    sorted.sort((a, b) => ratingOrder[a.rating] - ratingOrder[b.rating] || a.title.localeCompare(b.title, 'zh-Hant'))
  }
  return sorted
})

function toggleRating(r: string) {
  ratingFilter.value = ratingFilter.value === r ? '' : r
}

function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function onScroll() {
  showTop.value = window.scrollY > 600
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') selected.value = null
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <div class="mx-auto max-w-[1200px] px-3 sm:px-4">
    <header class="border-t-4 border-[#c73e1d] pt-5 pb-2 sm:pt-7">
      <p class="text-[12px] font-bold tracking-[0.3em] text-[#c73e1d]">2024–2026 新番</p>
      <h1 class="font-serif-tc mt-1 text-[34px] leading-tight font-black sm:text-[44px]">追番清單</h1>
      <p class="mt-2 text-[#6b6552]">資料來源：Google 試算表「Anime」· 評級跟試算表底色：橙＝夯爆了、黃＝頂級、粗體＝人上人、其餘＝NPC。撳卡可放大睇詳情。</p>
    </header>

    <section class="sticky top-0 z-20 -mx-3 border-b-[1.5px] border-[#1a1a1a] bg-[#f6f1e7]/95 px-3 py-3 backdrop-blur sm:-mx-4 sm:px-4">
      <div class="flex gap-2">
        <input
          v-model="query"
          type="search"
          placeholder="搜尋本季片名…"
          autocomplete="off"
          class="min-h-11 min-w-0 flex-1 border-[1.5px] border-[#1a1a1a] bg-white px-3 text-[15px] text-[#1a1a1a] placeholder:text-[#9a927c]"
        />
        <select
          v-model="sortBy"
          class="min-h-11 shrink-0 border-[1.5px] border-[#1a1a1a] bg-white px-2 text-[15px] text-[#1a1a1a]"
          aria-label="排序"
        >
          <option value="rating">評級</option>
          <option value="title">片名</option>
        </select>
      </div>

      <div class="mt-2 flex gap-1.5 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <button
          v-for="s in seasons"
          :key="s"
          type="button"
          :class="[
            'min-h-9 shrink-0 border-[1.5px] border-[#1a1a1a] px-3 text-[13px] font-bold',
            seasonFilter === s ? 'bg-[#1a1a1a] text-[#f6f1e7]' : 'bg-white text-[#1a1a1a]',
          ]"
          @click="seasonFilter = s"
        >{{ s }}</button>
      </div>

      <div class="mt-1.5 flex flex-wrap gap-1.5">
        <button
          type="button"
          :class="[
            'min-h-9 border-[1.5px] border-[#1a1a1a] px-3 text-[13px] font-bold',
            ratingFilter === '' ? 'bg-[#c73e1d] text-white' : 'bg-white text-[#1a1a1a]',
          ]"
          @click="ratingFilter = ''"
        >全部評級</button>
        <button
          v-for="s in stats"
          :key="s.rating"
          type="button"
          :class="[
            'min-h-9 border-[1.5px] border-[#1a1a1a] px-3 text-[13px] font-bold',
            ratingFilter === s.rating ? ratingChipClass[s.rating] : 'bg-white text-[#1a1a1a]',
          ]"
          @click="toggleRating(s.rating)"
        >{{ s.rating }} {{ s.count }}</button>
      </div>
    </section>

    <div class="mt-5 mb-3 flex items-baseline gap-3 border-b-2 border-[#1a1a1a] pb-2">
      <h2 class="font-serif-tc text-[26px] font-black">{{ seasonFilter }}</h2>
      <span class="text-sm text-[#6b6552]">{{ filtered.length }} 項</span>
    </div>

    <main class="mb-10 grid grid-cols-2 gap-3 min-[700px]:grid-cols-[repeat(auto-fill,minmax(170px,1fr))] min-[700px]:gap-4">
      <AnimeCard v-for="item in filtered" :key="`${item.season}-${item.title}`" :item="item" @select="selected = $event" />
      <p v-if="filtered.length === 0" class="col-span-full py-10 text-center text-[#6b6552]">本季沒有符合的項目。</p>
    </main>

    <footer class="border-t-[1.5px] border-[#1a1a1a] pt-3 pb-8 text-[13px] text-[#6b6552]">
      <p>封面圖來自公開來源，版權屬原權利人；如有失效會自動顯示文字封面。Vue 3 + Vite + TypeScript + Tailwind CSS，經 GitHub Actions 部署至 GitHub Pages。</p>
    </footer>
  </div>

  <button
    v-if="showTop"
    type="button"
    class="fixed right-4 bottom-5 z-30 flex h-11 w-11 items-center justify-center border-[1.5px] border-[#1a1a1a] bg-[#c73e1d] text-lg font-black text-white shadow-[3px_3px_0_#1a1a1a]"
    aria-label="回到頂部"
    @click="scrollTop"
  >↑</button>

  <div
    v-if="selected"
    class="fixed inset-0 z-40 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4"
    @click.self="selected = null"
  >
    <div class="max-h-[92dvh] w-full max-w-[420px] overflow-y-auto border-[1.5px] border-[#1a1a1a] bg-[#f6f1e7] p-4 shadow-[6px_6px_0_#1a1a1a]">
      <div class="mb-3 flex items-start justify-between gap-3">
        <h3 class="font-serif-tc text-xl leading-snug font-black">{{ selected.title }}</h3>
        <button
          type="button"
          class="flex h-9 w-9 shrink-0 items-center justify-center border-[1.5px] border-[#1a1a1a] bg-white text-base font-bold"
          aria-label="關閉"
          @click="selected = null"
        >✕</button>
      </div>
      <img
        v-if="selected.cover"
        :src="selected.cover"
        :alt="`${selected.title} 封面`"
        class="mx-auto aspect-[2/3] w-full max-w-[300px] border-[1.5px] border-[#1a1a1a] object-cover"
      />
      <div class="mt-4 flex items-center justify-between">
        <span class="font-bold text-[#6b6552]">{{ selected.season }}</span>
        <span :class="['-rotate-2 border-[1.5px] border-[#1a1a1a] px-3 py-1 text-sm font-black', ratingChipClass[selected.rating]]">{{ selected.rating }}</span>
      </div>
      <a
        v-if="selected.source"
        :href="selected.source"
        target="_blank"
        rel="noopener"
        class="mt-4 block border-[1.5px] border-[#1a1a1a] bg-[#1a1a1a] py-3 text-center text-[15px] font-bold text-[#f6f1e7]"
      >封面來源</a>
    </div>
  </div>
</template>
