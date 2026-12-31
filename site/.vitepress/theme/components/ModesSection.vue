<template>
  <section id="modes" class="section modes-section">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow"><span class="eyebrow-dot"></span>Three ways to play</p>
        <h2>Pick a table.</h2>
        <p class="section-lead">
          Every mode shares the same deck, the same sharp rules and the same clean top bar.
          Choose how much time or how many cards you want on the table.
        </p>
      </div>

      <div class="mode-grid">
        <article class="mode-card" style="--accent: #ffc857">
          <div class="mode-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">
              <rect x="3" y="3" width="7.5" height="7.5" rx="1.6" />
              <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.6" />
              <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6" />
              <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.6" />
            </svg>
          </div>
          <p class="mode-kicker">Solo · Full deck</p>
          <h3>Full game</h3>
          <p>
            The complete 81-card deck. Play 27, 54 or 81 cards, or set a 2, 5 or 10-minute
            clock. Twelve cards on the table, three more when there is no set.
          </p>
          <ul class="mode-facts">
            <li>Progressive card-outline hints</li>
            <li>Misses cost time or a point</li>
            <li>Deals three more when stuck</li>
          </ul>
        </article>

        <article class="mode-card" style="--accent: #8fd5ff">
          <div class="mode-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">
              <rect x="5" y="3" width="14" height="18" rx="2.4" />
              <path d="M12 8l4 4-4 4-4-4 4-4z" />
            </svg>
          </div>
          <p class="mode-kicker">Solo · Puzzle race</p>
          <h3>Find the third</h3>
          <p>
            Two cards of a set are shown; pick the completing card from six options. Play a
            2, 5 or 10-minute score chase or finish 10, 20 or 30 puzzles against the clock.
          </p>
          <ul class="mode-facts">
            <li>Timed rounds score points</li>
            <li>Puzzle-count rounds rank adjusted time</li>
            <li>A top 10 for every round length</li>
          </ul>
        </article>

        <article class="mode-card" style="--accent: #8fe7b4">
          <div class="mode-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="9" cy="8" r="3.2" />
              <path d="M2.8 20c0-3.2 2.5-5.2 6.2-5.2s6.2 2 6.2 5.2" />
              <path d="M16 5.2a3.2 3.2 0 0 1 0 6.1M17.5 14.8c2.3.5 3.7 2.2 3.7 5.2" />
            </svg>
          </div>
          <p class="mode-kicker">2–6 players · Shared table</p>
          <h3>Multiplayer</h3>
          <p>
            Pass-and-play on one table. Whoever spots a set taps the three cards, then taps
            their name on a full-screen grid to claim the set.
          </p>
          <ul class="mode-facts">
            <li>Add up to six named players</li>
            <li>Full-screen attribution zones</li>
            <li>Wrong triples cost the picker a point</li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mode-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  margin-top: 40px;
}

.mode-card {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-height: 330px;
  padding: 28px 26px 24px;
  border-radius: 18px;
  border: 1px solid rgba(244, 248, 244, 0.1);
  background: linear-gradient(180deg, rgba(17, 57, 50, 0.94), rgba(11, 44, 39, 0.94));
}

.mode-card::before {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  height: 3px;
  background: var(--accent);
  opacity: 0.9;
}

.mode-icon {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  margin-bottom: 20px;
  border-radius: 13px;
  color: var(--accent);
  background: rgba(255, 255, 255, 0.055);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.mode-kicker {
  margin: 0 0 6px;
  color: var(--accent);
  font-size: 0.7rem;
  font-weight: 750;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

h3 {
  margin: 0 0 12px;
  color: var(--ink);
  font-size: 1.48rem;
  font-weight: 750;
  letter-spacing: -0.02em;
}

.mode-card > p:not(.mode-kicker) {
  margin: 0 0 22px;
  color: var(--text-2);
  font-size: 0.94rem;
  line-height: 1.68;
}

.mode-facts {
  display: grid;
  gap: 9px;
  margin: auto 0 0;
  padding: 18px 0 0;
  list-style: none;
  border-top: 1px solid rgba(244, 248, 244, 0.1);
}

.mode-facts li {
  display: flex;
  align-items: baseline;
  gap: 10px;
  color: var(--text-2);
  font-size: 0.83rem;
  line-height: 1.4;
}

.mode-facts li::before {
  content: '';
  flex: 0 0 auto;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
  transform: translateY(-1px);
}

@media (max-width: 920px) {
  .mode-grid {
    grid-template-columns: 1fr;
    gap: 14px;
    margin-top: 30px;
  }

  .mode-card {
    min-height: 0;
  }
}
</style>
