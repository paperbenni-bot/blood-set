<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import { categories, screenshots } from '../screenshots.js'

const activeFilter = ref('all')
const lightbox = ref(-1)
const closeBtn = ref(null)
let lastTrigger = null

const filters = computed(() =>
  categories.map((category) => ({
    ...category,
    count:
      category.id === 'all'
        ? screenshots.length
        : screenshots.filter((shot) => shot.category === category.id).length
  }))
)

const filtered = computed(() =>
  activeFilter.value === 'all'
    ? screenshots
    : screenshots.filter((shot) => shot.category === activeFilter.value)
)

const current = computed(() =>
  lightbox.value >= 0 ? filtered.value[lightbox.value] : null
)

function setFilter(id) {
  activeFilter.value = id
  lightbox.value = -1
}

function open(index, event) {
  lastTrigger = event?.currentTarget ?? null
  lightbox.value = index
}

function close() {
  lightbox.value = -1
  if (lastTrigger) {
    const trigger = lastTrigger
    lastTrigger = null
    nextTick(() => trigger.focus?.())
  }
}

function step(delta) {
  const total = filtered.value.length
  if (total === 0) return
  lightbox.value = (lightbox.value + delta + total) % total
}

function onKey(event) {
  if (lightbox.value < 0) return
  if (event.key === 'Escape') close()
  else if (event.key === 'ArrowRight') step(1)
  else if (event.key === 'ArrowLeft') step(-1)
}

watch(lightbox, async (value) => {
  document.body.style.overflow = value >= 0 ? 'hidden' : ''
  if (value >= 0) {
    await nextTick()
    closeBtn.value?.focus()
  }
})

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <section id="screenshots" class="section gallery-section">
    <div class="wrap">
      <div class="section-head gallery-head">
        <div>
          <p class="eyebrow"><span class="eyebrow-dot"></span>Screenshots</p>
          <h2>On the table.</h2>
          <p class="section-lead">
            Every shot below is a 2× native render of the shared UI code — the same
            screenshots as the README, covering menus, Full game, Find the third,
            Multiplayer and landscape layouts. Click one to enlarge.
          </p>
        </div>
        <a class="gallery-repo-link" href="https://github.com/paperbenni-bot/blood-set#screenshots">
          See on GitHub
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </a>
      </div>

      <div class="filters" role="group" aria-label="Filter screenshots">
        <button
          v-for="filter in filters"
          :key="filter.id"
          type="button"
          class="filter"
          :class="{ active: activeFilter === filter.id }"
          :aria-pressed="activeFilter === filter.id"
          @click="setFilter(filter.id)"
        >
          {{ filter.label }}
          <span class="filter-count">{{ filter.count }}</span>
        </button>
      </div>

      <div class="shot-grid">
        <button
          v-for="(shot, index) in filtered"
          :key="shot.id"
          type="button"
          class="shot"
          :aria-label="`Open screenshot: ${shot.title}`"
          @click="open(index, $event)"
        >
          <span class="shot-media">
            <img
              :src="withBase(`/screenshots/${shot.file}`)"
              :alt="shot.alt"
              width="822"
              height="1720"
              loading="lazy"
              decoding="async"
            />
          </span>
          <span class="shot-caption">
            <strong>{{ shot.title }}</strong>
            <span>{{ shot.caption }}</span>
          </span>
        </button>
      </div>
    </div>

    <Teleport to="body">
      <div
        v-if="current"
        class="lightbox"
        role="dialog"
        aria-modal="true"
        :aria-label="current.title"
        @click.self="close"
      >
        <button
          ref="closeBtn"
          type="button"
          class="lb-button lb-close"
          aria-label="Close screenshot viewer"
          @click="close"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <button
          type="button"
          class="lb-button lb-prev"
          aria-label="Previous screenshot"
          @click="step(-1)"
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m15 5-7 7 7 7" />
          </svg>
        </button>

        <figure class="lb-figure" @click.stop>
          <img
            :src="withBase(`/screenshots/${current.file}`)"
            :alt="current.alt"
            width="822"
            height="1720"
          />
          <figcaption class="lb-caption">
            <div>
              <strong>{{ current.title }}</strong>
              <span>{{ current.caption }}</span>
            </div>
            <span class="lb-count">{{ lightbox + 1 }} / {{ filtered.length }}</span>
          </figcaption>
        </figure>

        <button
          type="button"
          class="lb-button lb-next"
          aria-label="Next screenshot"
          @click="step(1)"
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m9 5 7 7-7 7" />
          </svg>
        </button>
      </div>
    </Teleport>
  </section>
</template>

<style scoped>
.gallery-section {
  border-top: 1px solid rgba(244, 248, 244, 0.07);
  background:
    radial-gradient(820px 420px at 12% 10%, rgba(143, 213, 255, 0.055), transparent 70%),
    #082824;
}

.gallery-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 28px;
}

.gallery-head > div {
  max-width: 680px;
}

.gallery-repo-link {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 6px;
  margin-top: 34px;
  color: var(--mint);
  font-size: 0.84rem;
  font-weight: 650;
  text-decoration: none;
}

.gallery-repo-link:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 26px 0 24px;
}

.filter {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid rgba(244, 248, 244, 0.12);
  background: rgba(255, 255, 255, 0.035);
  color: var(--text-2);
  font: inherit;
  font-size: 0.82rem;
  font-weight: 650;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.filter:hover {
  color: var(--ink);
  background: rgba(255, 255, 255, 0.075);
  border-color: rgba(244, 248, 244, 0.22);
}

.filter.active {
  color: #12302b;
  background: var(--gold);
  border-color: var(--gold);
}

.filter-count {
  font-size: 0.7rem;
  font-variant-numeric: tabular-nums;
  opacity: 0.72;
}

.shot-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 24px 16px;
}

.shot {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: zoom-in;
}

.shot-media {
  display: block;
  padding: 4px;
  border-radius: 15px;
  border: 1px solid rgba(244, 248, 244, 0.1);
  background: #0d302a;
  transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
}

.shot-media img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 822 / 1720;
  border-radius: 11px;
  background: #071e1b;
}

.shot:hover .shot-media,
.shot:focus-visible .shot-media {
  transform: translateY(-3px);
  border-color: rgba(255, 200, 87, 0.55);
  box-shadow: 0 18px 32px -18px rgba(0, 0, 0, 0.8);
}

.shot:focus-visible {
  outline: none;
}

.shot-caption {
  display: grid;
  gap: 3px;
  padding: 10px 2px 0;
}

.shot-caption strong {
  color: var(--ink);
  font-size: 0.86rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.shot-caption span {
  color: var(--text-3);
  font-size: 0.75rem;
  line-height: 1.45;
}

/* Lightbox is teleported to body; scoped selectors still carry the data attribute. */
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 28px;
  background: rgba(3, 16, 14, 0.9);
  backdrop-filter: blur(10px);
}

.lb-figure {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  max-width: min(92vw, 520px);
  margin: 0;
}

.lb-figure img {
  display: block;
  width: auto;
  max-width: 100%;
  max-height: calc(100vh - 170px);
  border-radius: 22px;
  border: 1px solid rgba(244, 248, 244, 0.16);
  box-shadow: 0 40px 90px -30px rgba(0, 0, 0, 0.95);
  background: #071e1b;
}

.lb-caption {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;
  width: 100%;
  max-width: 440px;
  color: var(--text-2);
  font-size: 0.82rem;
  line-height: 1.5;
}

.lb-caption strong {
  display: block;
  margin-bottom: 2px;
  color: var(--ink);
  font-size: 0.96rem;
}

.lb-count {
  flex: 0 0 auto;
  color: var(--text-3);
  font-variant-numeric: tabular-nums;
  font-size: 0.78rem;
  white-space: nowrap;
}

.lb-button {
  position: fixed;
  z-index: 1001;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(244, 248, 244, 0.18);
  background: rgba(13, 48, 42, 0.92);
  color: var(--ink);
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease, transform 0.15s ease;
}

.lb-button:hover {
  background: #194b43;
  border-color: rgba(255, 200, 87, 0.55);
}

.lb-button:focus-visible {
  outline: 2px solid var(--gold);
  outline-offset: 2px;
}

.lb-close {
  top: 20px;
  right: 20px;
}

.lb-prev {
  top: 50%;
  left: 20px;
  transform: translateY(-50%);
}

.lb-next {
  top: 50%;
  right: 20px;
  transform: translateY(-50%);
}

.lb-prev:hover,
.lb-next:hover {
  transform: translateY(-50%) scale(1.04);
}

@media (max-width: 1020px) {
  .shot-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (max-width: 780px) {
  .gallery-head {
    align-items: flex-start;
    flex-direction: column;
    gap: 14px;
  }

  .gallery-repo-link {
    margin-top: 0;
  }

  .shot-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 540px) {
  .shot-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px 12px;
  }

  .filters {
    gap: 6px;
    margin: 20px 0;
  }

  .filter {
    padding: 7px 10px;
    font-size: 0.78rem;
  }

  .lightbox {
    padding: 16px;
  }

  .lb-prev,
  .lb-next {
    top: auto;
    bottom: 18px;
    transform: none;
  }

  .lb-prev:hover,
  .lb-next:hover {
    transform: scale(1.04);
  }

  .lb-prev {
    left: calc(50% - 56px);
  }

  .lb-next {
    right: calc(50% - 56px);
  }

  .lb-figure {
    max-width: 100%;
  }

  .lb-figure img {
    max-height: calc(100vh - 210px);
  }

  .lb-caption {
    padding: 0 4px;
  }
}
</style>
