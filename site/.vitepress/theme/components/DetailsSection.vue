<template>
  <section id="details" class="details-section">
    <div class="wrap details-layout">
      <div class="details-intro">
        <p class="eyebrow"><span class="eyebrow-dot"></span>Built for playing</p>
        <h2>Small details,<br />done properly.</h2>
        <p class="section-lead">
          No account, no ads and no network needed to play. Just a readable table, honest
          scores and a clock that stays out of the way.
        </p>
        <a class="text-link" :href="withBase('/how-to-play.html')">Read the full rules →</a>
      </div>

      <div class="detail-list">
        <article class="detail-item">
          <div class="detail-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 18h6M10 21h4" />
              <path d="M12 3a6 6 0 0 0-3.5 10.9c.7.6 1.2 1.3 1.4 2.1h4.2c.2-.8.7-1.5 1.4-2.1A6 6 0 0 0 12 3z" />
            </svg>
          </div>
          <div>
            <h3>Hints with a price</h3>
            <p>
              Full game hints outline one card at a time; Find-the-third hints rule out a
              wrong option. Hints always cost something — time in a race, points in timed play.
            </p>
          </div>
        </article>

        <article class="detail-item">
          <div class="detail-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M7 4h10v5a5 5 0 0 1-10 0V4z" />
              <path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M12 14v4M8.5 20h7" />
            </svg>
          </div>
          <div>
            <h3>A top 10 per round length</h3>
            <p>
              Six local boards: 2, 5 and 10-minute score chases, plus 10, 20 and 30-puzzle
              time races. Timed boards reward points; puzzle-count boards rank adjusted time.
            </p>
          </div>
        </article>

        <article class="detail-item">
          <div class="detail-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="6" y="2.5" width="12" height="19" rx="2.6" />
              <path d="M10 18.5h4" />
            </svg>
          </div>
          <div>
            <h3>Made for one hand</h3>
            <p>
              Portrait screens, safe-area padding and controls within thumb reach. A fixed-width
              rolling clock, crisp symbols and high-contrast stats keep the table readable.
            </p>
          </div>
        </article>

        <article class="detail-item">
          <div class="detail-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="m12 3 9 5-9 5-9-5 9-5z" />
              <path d="m3 13 9 5 9-5M3 17l9 5 9-5" />
            </svg>
          </div>
          <div>
            <h3>One core, Android &amp; Linux</h3>
            <p>
              The rules, screens and tests are pure Blood. Android renders through Vulkan;
              Linux uses wgpu-native. Both share the same UI, logic and local profile format.
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { withBase } from 'vitepress'
</script>

<style scoped>
.details-section {
  padding: clamp(64px, 9vw, 104px) 0;
  border-top: 1px solid rgba(244, 248, 244, 0.07);
  background: #0a2a25;
}

.details-layout {
  display: grid;
  grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr);
  gap: 56px;
  align-items: start;
}

.details-intro {
  position: sticky;
  top: calc(var(--vp-nav-height) + 32px);
}

h2 {
  margin: 14px 0 16px;
  color: var(--ink);
  font-size: clamp(2rem, 3.4vw, 2.9rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.035em;
}

.details-intro .section-lead {
  margin-bottom: 22px;
}

.text-link {
  display: inline-flex;
  align-items: center;
  color: var(--mint);
  font-size: 0.92rem;
  font-weight: 650;
  text-decoration: none;
}

.text-link:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.detail-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 28px;
}

.detail-item {
  display: flex;
  gap: 14px;
  padding: 24px 0;
  border-top: 1px solid rgba(244, 248, 244, 0.11);
}

.detail-item:nth-child(-n + 2) {
  padding-top: 4px;
  border-top: 0;
}

.detail-icon {
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 11px;
  color: var(--gold);
  background: rgba(255, 200, 87, 0.09);
  border: 1px solid rgba(255, 200, 87, 0.14);
}

.detail-item h3 {
  margin: 3px 0 8px;
  color: var(--ink);
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.detail-item p {
  margin: 0;
  color: var(--text-2);
  font-size: 0.88rem;
  line-height: 1.68;
}

@media (max-width: 920px) {
  .details-layout {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .details-intro {
    position: static;
  }
}

@media (max-width: 640px) {
  .detail-list {
    grid-template-columns: 1fr;
  }

  .detail-item:nth-child(2) {
    padding-top: 24px;
    border-top: 1px solid rgba(244, 248, 244, 0.11);
  }
}
</style>
