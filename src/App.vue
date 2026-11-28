<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import AnimeCard from './components/AnimeCard.vue'
import { animeList, type AnimeItem, type Rating } from './data/anime'

const ratingOrder: Record<Rating, number> = { '夯爆了': 0, '頂級': 1, '人上人': 2, 'NPC': 3 }
const ratings = Object.keys(ratingOrder) as Rating[]
const seasons = [...new Set(animeList.map((x) => x.season))]

const query = ref('')
const seasonFilter = ref('')
const ratingFilter = ref('')
const sortBy = ref<'season' | 'rating' | 'title'>('season')
const selected = ref<AnimeItem | null>(null)
const showTop = ref(false)

const ratingChipClass: Record<string, string> = {
  '夯爆了': 'bg-[#ff9900] text-black border-[#ff9900]',
  '頂級': 'bg-[#ffe600] text-black border-[#ffe600]',
  '人上人': 'bg-white text-black border-white',
  'NPC': 'bg-[#3a424e] text-[#d7dee6] border-[#3a424e]',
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

const grouped = computed(() => {
  if (sortBy.value !== 'season') return null
  const groups: { season: string; items: AnimeItem[] }[] = []
  for (const item of filtered.value) {
    const last = groups[groups.length - 1]
    if (last && last.season === item.season) last.items.push(item)
    else groups.push({ season: item.season, items: [item] })
  }
  return groups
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
    <header class="pt-5 pb-2 sm:pt-7">
      <h1 class="text-[26px] font-extrabold sm:text-[32px]">Anime 追番清單</h1>
      <p class="mt-2 text-[#aeb8c2]">2024–2026 新番 · 附封面圖查閱 · 資料來源：Google 試算表「Anime」</p>
      <p class="mt-2 text-[13px] text-[#8b96a3]">評級跟試算表底色：橙＝夯爆了、黃＝頂級、粗體＝人上人、其餘＝NPC。撳卡可放大睇詳情。</p>
    </header>

    <section class="sticky top-0 z-20 -mx-3 bg-[#111418]/95 px-3 py-3 backdrop-blur sm:-mx-4 sm:px-4">
      <div class="flex gap-2">
        <input
          v-model="query"
          type="search"
          placeholder="搜尋片名…"
          autocomplete="off"
          class="min-h-11 min-w-0 flex-1 rounded-[10px] border border-[#2b333f] bg-[#1c222a] px-3 text-[15px] text-[#eef1f4]"
        />
        <select
          v-model="sortBy"
          class="min-h-11 shrink-0 rounded-[10px] border border-[#2b333f] bg-[#1c222a] px-2 text-[15px] text-[#eef1f4]"
          aria-label="排序"
        >
          <option value="season">季度</option>
          <option value="rating">評級</option>
          <option value="title">片名</option>
        </select>
      </div>

      <div class="mt-2 flex flex-wrap gap-1.5">
        <button
          type="button"
          :class="[
            'min-h-9 rounded-full border px-3 text-[13px] font-bold',
            ratingFilter === '' ? 'border-[#eef1f4] bg-[#eef1f4] text-black' : 'border-[#2b333f] bg-[#1c222a] text-[#aeb8c2]',
          ]"
          @click="ratingFilter = ''"
        >全部 {{ animeList.length }}</button>
        <button
          v-for="s in stats"
          :key="s.rating"
          type="button"
          :class="[
            'min-h-9 rounded-full border px-3 text-[13px] font-bold',
            ratingFilter === s.rating ? ratingChipClass[s.rating] : 'border-[#2b333f] bg-[#1c222a] text-[#aeb8c2]',
          ]"
          @click="toggleRating(s.rating)"
        >{{ s.rating }} {{ s.count }}</button>
      </div>

      <div class="mt-2 flex gap-1.5 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <button
          type="button"
          :class="[
            'min-h-9 shrink-0 rounded-full border px-3 text-[13px] font-semibold',
            seasonFilter === '' ? 'border-[#7fb3ff] bg-[#7fb3ff] text-black' : 'border-[#2b333f] bg-[#1c222a] text-[#aeb8c2]',
          ]"
          @click="seasonFilter = ''"
        >全部季度</button>
        <button
          v-for="s in seasons"
          :key="s"
          type="button"
          :class="[
            'min-h-9 shrink-0 rounded-full border px-3 text-[13px] font-semibold',
            seasonFilter === s ? 'border-[#7fb3ff] bg-[#7fb3ff] text-black' : 'border-[#2b333f] bg-[#1c222a] text-[#aeb8c2]',
          ]"
          @click="seasonFilter = seasonFilter === s ? '' : s"
        >{{ s }}</button>
      </div>
    </section>

    <p class="mt-1 text-[#aeb8c2]">顯示 {{ filtered.length }} / {{ animeList.length }} 項</p>

    <main class="mt-3 mb-10">
      <template v-if="grouped">
        <section v-for="g in grouped" :key="g.season" class="mb-6">
          <h2 class="mb-2 flex items-baseline gap-2 text-lg font-extrabold">
            {{ g.season }} <span class="text-sm font-normal text-[#8b96a3]">{{ g.items.length }} 項</span>
          </h2>
          <div class="grid grid-cols-2 gap-2.5 min-[700px]:grid-cols-[repeat(auto-fill,minmax(170px,1fr))] min-[700px]:gap-3.5">
            <AnimeCard v-for="item in g.items" :key="`${item.season}-${item.title}`" :item="item" @select="selected = $event" />
          </div>
        </section>
      </template>
      <div v-else class="grid grid-cols-2 gap-2.5 min-[700px]:grid-cols-[repeat(auto-fill,minmax(170px,1fr))] min-[700px]:gap-3.5">
        <AnimeCard v-for="item in filtered" :key="`${item.season}-${item.title}`" :item="item" @select="selected = $event" />
      </div>
      <p v-if="filtered.length === 0" class="py-10 text-center text-[#aeb8c2]">沒有符合的項目。</p>
    </main>

    <footer class="pb-8 text-[13px] text-[#8b96a3]">
      <p>封面圖來自公開來源，版權屬原權利人；如有失效會自動顯示文字封面。Vue 3 + Vite + TypeScript + Tailwind CSS，經 GitHub Actions 部署至 GitHub Pages。</p>
    </footer>
  </div>

  <button
    v-if="showTop"
    type="button"
    class="fixed right-4 bottom-5 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-[#eef1f4] text-lg font-bold text-black shadow-lg"
    aria-label="回到頂部"
    @click="scrollTop"
  >↑</button>

  <div
    v-if="selected"
    class="fixed inset-0 z-40 flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-4"
    @click.self="selected = null"
  >
    <div class="max-h-[92dvh] w-full max-w-[420px] overflow-y-auto rounded-t-3xl bg-[#1c222a] p-4 sm:rounded-3xl">
      <div class="mb-3 flex items-start justify-between gap-3">
        <h3 class="text-lg leading-snug font-extrabold">{{ selected.title }}</h3>
        <button
          type="button"
          class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2b333f] text-base"
          aria-label="關閉"
          @click="selected = null"
        >✕</button>
      </div>
      <img
        v-if="selected.cover"
        :src="selected.cover"
        :alt="`${selected.title} 封面`"
        class="mx-auto aspect-[2/3] w-full max-w-[300px] rounded-2xl object-cover"
      />
      <div class="mt-4 flex items-center justify-between">
        <span class="text-[#aeb8c2]">{{ selected.season }}</span>
        <span :class="['rounded-full px-3 py-1 text-sm font-bold', ratingChipClass[selected.rating]]">{{ selected.rating }}</span>
      </div>
      <a
        v-if="selected.source"
        :href="selected.source"
        target="_blank"
        rel="noopener"
        class="mt-4 block rounded-[10px] bg-[#2b333f] py-3 text-center text-[15px] font-semibold text-[#7fb3ff]"
      >封面來源</a>
    </div>
  </div>
</template>
