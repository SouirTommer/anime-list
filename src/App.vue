<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import AnimeCard from './components/AnimeCard.vue'
import { animeList, type AnimeItem, type Rating } from './data/anime'

const ratingOrder: Record<Rating, number> = { '夯爆了': 0, '頂級': 1, '人上人': 2, 'NPC': 3 }
const ratings = Object.keys(ratingOrder) as Rating[]
const seasons = [...new Set(animeList.map((x) => x.season))].sort((a, b) => {
  if (a === '補番') return 1
  if (b === '補番') return -1
  const pa = a.match(/^(\d+)年(\d+)月$/)
  const pb = b.match(/^(\d+)年(\d+)月$/)
  if (!pa || !pb) return 0
  return Number(pa[1]) - Number(pb[1]) || Number(pa[2]) - Number(pb[2])
})

function currentSeason(): string {
  const now = new Date()
  const yy = String(now.getFullYear()).slice(-2)
  const m = now.getMonth() + 1
  const q = m <= 3 ? 1 : m <= 6 ? 4 : m <= 9 ? 7 : 10
  const label = `${yy}年${q}月`
  if (seasons.includes(label)) return label
  const dated = seasons.filter((s) => s !== '補番')
  return dated[dated.length - 1] ?? seasons[seasons.length - 1]
}

const query = ref('')
const seasonFilter = ref(currentSeason())
const ratingFilter = ref('')
const selected = ref<AnimeItem | null>(null)
const showTop = ref(false)
const seasonNav = ref<HTMLElement | null>(null)
const canScrollLeft = ref(false)
const canScrollRight = ref(false)

function updateSeasonNav() {
  const el = seasonNav.value
  if (!el) return
  canScrollLeft.value = el.scrollLeft > 4
  canScrollRight.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 4
}

function scrollSeasons(dir: number) {
  seasonNav.value?.scrollBy({ left: dir * 220, behavior: 'smooth' })
}

function centerActiveSeason(instant = false) {
  const el = seasonNav.value
  const active = el?.querySelector<HTMLElement>('[data-active="true"]')
  active?.scrollIntoView({ behavior: instant ? 'auto' : 'smooth', inline: 'center', block: 'nearest' })
}

watch(seasonFilter, () => nextTick(centerActiveSeason))

watch([seasonFilter, ratingFilter], () => window.scrollTo({ top: 0, behavior: 'smooth' }))

let closedByPopstate = false

watch(selected, (v, old) => {
  document.body.style.overflow = v ? 'hidden' : ''
  if (v && !old) history.pushState({ modal: true }, '')
  if (!v && old) {
    if (closedByPopstate) closedByPopstate = false
    else history.back()
  }
})

function onPopState() {
  if (selected.value) {
    closedByPopstate = true
    selected.value = null
  }
}

const selectedIndex = computed(() =>
  selected.value ? filtered.value.findIndex((x) => x.season === selected.value!.season && x.title === selected.value!.title) : -1,
)

function stepSelected(dir: number) {
  const i = selectedIndex.value + dir
  if (i >= 0 && i < filtered.value.length) selected.value = filtered.value[i]
}

const ratingDot: Record<string, string> = {
  '夯爆了': 'bg-[#f97316]',
  '頂級': 'bg-[#facc15]',
  '人上人': 'bg-[#e7eef5]',
  'NPC': 'bg-[#5b728c]',
}

const searching = computed(() => query.value.trim().length > 0)

const baseList = computed(() => {
  const q = query.value.trim()
  return animeList.filter((x) => (q ? x.title.includes(q) : x.season === seasonFilter.value))
})

const stats = computed(() => {
  const byRating = new Map<Rating, number>()
  for (const item of baseList.value) byRating.set(item.rating, (byRating.get(item.rating) ?? 0) + 1)
  return ratings.map((r) => ({ rating: r, count: byRating.get(r) ?? 0 }))
})

const filtered = computed(() => {
  const list = baseList.value.filter((x) => !ratingFilter.value || x.rating === ratingFilter.value)
  const sorted = [...list]
  sorted.sort((a, b) => ratingOrder[a.rating] - ratingOrder[b.rating] || a.title.localeCompare(b.title, 'zh-Hant'))
  return sorted
})

function clearFilters() {
  query.value = ''
  ratingFilter.value = ''
}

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
  if (selected.value && e.key === 'ArrowLeft') stepSelected(-1)
  if (selected.value && e.key === 'ArrowRight') stepSelected(1)
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
  window.addEventListener('resize', updateSeasonNav)
  window.addEventListener('popstate', onPopState)
  nextTick(() => {
    centerActiveSeason(true)
    updateSeasonNav()
  })
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('resize', updateSeasonNav)
  window.removeEventListener('popstate', onPopState)
  document.body.style.overflow = ''
})
</script>

<template>
  <div class="min-h-dvh">
    <header class="sticky top-0 z-30 bg-[#0b1622]/95 backdrop-blur">
      <div class="mx-auto flex max-w-[1100px] items-center gap-3 px-4 py-3">
        <span class="text-lg font-black tracking-tight whitespace-nowrap text-[#e7eef5]">追番<span class="text-[#3db4f2]">清單</span></span>
        <input
          v-model="query"
          type="search"
          placeholder="搜尋"
          autocomplete="off"
          class="ml-auto min-h-11 w-full max-w-[260px] rounded-md bg-[#151f2e] px-3 text-sm text-[#e7eef5] placeholder:text-[#8ba0b5] focus:outline-2 focus:outline-[#3db4f2]"
        />
      </div>
    </header>

    <div class="mx-auto max-w-[1100px] px-4">
      <div class="relative mt-4">
        <nav
          ref="seasonNav"
          class="flex gap-1 overflow-x-auto scroll-smooth pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="季度"
          @scroll="updateSeasonNav"
        >
          <button
            v-for="s in seasons"
            :key="s"
            type="button"
            :data-active="seasonFilter === s && !searching"
            :class="[
              'min-h-11 shrink-0 rounded-md px-3 text-sm font-medium whitespace-nowrap',
              seasonFilter === s && !searching ? 'bg-[#3db4f2] text-[#0b1622]' : 'bg-[#151f2e] text-[#8ba0b5] hover:text-[#e7eef5]',
            ]"
            @click="seasonFilter = s; query = ''"
          >{{ s }}</button>
        </nav>
        <div v-if="canScrollLeft" class="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#0b1622] to-transparent" />
        <div v-if="canScrollRight" class="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#0b1622] to-transparent" />
        <button
          v-if="canScrollLeft"
          type="button"
          class="absolute top-1/2 left-0 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-[#151f2e] text-sm text-[#e7eef5] shadow"
          aria-label="向左捲動季度"
          @click="scrollSeasons(-1)"
        >‹</button>
        <button
          v-if="canScrollRight"
          type="button"
          class="absolute top-1/2 right-0 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-[#151f2e] text-sm text-[#e7eef5] shadow"
          aria-label="向右捲動季度"
          @click="scrollSeasons(1)"
        >›</button>
      </div>

      <div class="mt-3 flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          :class="[
            'min-h-10 rounded-md px-2.5 text-[13px] font-medium',
            ratingFilter === '' ? 'bg-[#e7eef5] text-[#0b1622]' : 'bg-[#151f2e] text-[#8ba0b5] hover:text-[#e7eef5]',
          ]"
          @click="ratingFilter = ''"
        >全部評級</button>
        <button
          v-for="s in stats"
          :key="s.rating"
          type="button"
          :disabled="s.count === 0"
          :class="[
            'flex min-h-10 items-center gap-1.5 rounded-md px-2.5 text-[13px] font-medium disabled:cursor-not-allowed disabled:opacity-40',
            ratingFilter === s.rating ? 'bg-[#e7eef5] text-[#0b1622]' : 'bg-[#151f2e] text-[#8ba0b5] hover:text-[#e7eef5]',
          ]"
          @click="toggleRating(s.rating)"
        >
          <span :class="['inline-block h-2 w-2 rounded-full ring-1 ring-black/40', ratingDot[s.rating]]" />
          {{ s.rating }} {{ s.count }}
        </button>
      </div>

      <div class="mt-6 mb-3 flex items-baseline gap-2">
        <h2 class="text-xl font-bold text-[#e7eef5]">{{ searching ? `搜尋「${query.trim()}」` : seasonFilter }}</h2>
        <span class="text-sm text-[#5b728c]">{{ filtered.length }} 項</span>
      </div>

      <main class="mb-10 grid grid-cols-3 gap-x-3 gap-y-5 min-[700px]:grid-cols-[repeat(auto-fill,minmax(150px,1fr))] min-[700px]:gap-x-4">
        <AnimeCard v-for="(item, i) in filtered" :key="`${item.season}-${item.title}`" :item="item" :eager="i < 6" @select="selected = $event" />
        <div v-if="filtered.length === 0" class="col-span-full py-10 text-center">
          <p class="text-[#8ba0b5]">沒有符合的項目。</p>
          <button
            type="button"
            class="mt-3 rounded-md bg-[#3db4f2] px-4 py-2 text-sm font-bold text-[#0b1622]"
            @click="clearFilters"
          >清除篩選</button>
        </div>
      </main>

    </div>
  </div>

  <button
    v-if="showTop"
    type="button"
    class="fixed right-4 bottom-5 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-[#3db4f2] text-lg font-bold text-[#0b1622] shadow-lg"
    aria-label="回到頂部"
    @click="scrollTop"
  >↑</button>

  <Transition name="modal">
  <div
    v-if="selected"
    class="fixed inset-0 z-40 flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-4"
    @click.self="selected = null"
  >
    <div class="modal-panel max-h-[92dvh] w-full max-w-[420px] overflow-y-auto rounded-t-2xl bg-[#151f2e] p-4 sm:rounded-2xl">
      <div class="mb-3 flex items-start justify-between gap-3">
        <h3 class="text-lg leading-snug font-bold text-[#e7eef5]">{{ selected.title }}</h3>
        <button
          type="button"
          class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0b1622] text-base text-[#8ba0b5]"
          aria-label="關閉"
          @click="selected = null"
        >✕</button>
      </div>
      <img
        v-if="selected.cover"
        referrerpolicy="no-referrer"
        :src="selected.cover"
        :alt="`${selected.title} 封面`"
        class="mx-auto max-h-[55dvh] w-auto max-w-full rounded-md bg-[#0b1622] object-contain"
      />
      <div class="mt-4 flex items-center justify-between text-sm">
        <span class="text-[#8ba0b5]">{{ selected.season }}</span>
        <span class="flex items-center gap-1.5 font-medium text-[#e7eef5]">
          <span :class="['inline-block h-2 w-2 rounded-full', ratingDot[selected.rating]]" />
          {{ selected.rating }}
        </span>
      </div>
      <div class="mt-4 flex gap-2">
        <button
          type="button"
          class="flex-1 rounded-md bg-[#0b1622] py-2.5 text-sm font-medium text-[#e7eef5] disabled:opacity-35"
          :disabled="selectedIndex <= 0"
          @click="stepSelected(-1)"
        >‹ 上一部</button>
        <button
          type="button"
          class="flex-1 rounded-md bg-[#0b1622] py-2.5 text-sm font-medium text-[#e7eef5] disabled:opacity-35"
          :disabled="selectedIndex < 0 || selectedIndex >= filtered.length - 1"
          @click="stepSelected(1)"
        >下一部 ›</button>
      </div>
      <a
        :href="`https://www.google.com/search?q=${encodeURIComponent(selected.title)}`"
        target="_blank"
        rel="noopener"
        class="mt-4 block rounded-md bg-[#3db4f2] py-3 text-center text-[15px] font-bold text-[#0b1622]"
      >搜尋</a>
    </div>
  </div>
  </Transition>
</template>
