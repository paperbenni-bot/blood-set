<script setup>
import { withBase } from 'vitepress'

const version = import.meta.env.VITE_APP_VERSION || 'dev'
const versionCode = import.meta.env.VITE_VERSION_CODE || ''
const apkUrl =
  'https://github.com/paperbenni-bot/blood-set/releases/latest/download/set-practice.apk'
const linuxUrl =
  'https://github.com/paperbenni-bot/blood-set/releases/latest/download/set-practice-linux-x86_64'
</script>

<template>
  <section class="hero">
    <div class="wrap hero-inner">
      <div class="hero-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span>The card game Set</p>
        <h1>SET<span class="period" aria-hidden="true"></span></h1>
        <p class="hero-tagline">All the same, or all different.</p>
        <p class="hero-lead">
          A sharp, native Set table for Android and Linux. Play the full 81-card deck, race
          ten to thirty Find-the-third puzzles, or pass-and-play with up to six people.
        </p>

        <div class="hero-actions">
          <a class="btn btn-gold" :href="apkUrl">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true">
              <rect x="6" y="2.5" width="12" height="19" rx="2.6" />
              <path d="M10 18.5h4" />
            </svg>
            Download for Android
          </a>
          <a class="btn btn-ghost" :href="linuxUrl">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="16" rx="2.4" />
              <path d="m8 9 3 3-3 3M13 15h4" />
            </svg>
            Download for Linux
          </a>
        </div>

        <p class="hero-meta">
          <span class="version">v{{ version }}<template v-if="versionCode"> · build {{ versionCode }}</template></span>
          <span>Android 9+ · Linux x86_64</span>
          <a :href="withBase('/how-to-play.html')">How to play →</a>
        </p>
      </div>

      <div class="hero-visual">
        <svg class="hero-symbols" viewBox="0 0 520 600" fill="none" aria-hidden="true">
          <g stroke="currentColor" stroke-width="2.5">
            <g class="sym-gold" transform="translate(14 38) rotate(-13 60 88)">
              <rect x="0" y="0" width="120" height="176" rx="18" />
              <path d="M60 62 L86 88 L60 114 L34 88 Z" />
            </g>
            <g class="sym-sky" transform="translate(365 306) rotate(12 60 88)">
              <rect x="0" y="0" width="120" height="176" rx="18" />
              <ellipse cx="60" cy="66" rx="24" ry="33" />
              <ellipse cx="60" cy="112" rx="24" ry="33" />
            </g>
            <g class="sym-mint" transform="translate(24 386) rotate(7 60 88)">
              <rect x="0" y="0" width="120" height="176" rx="18" />
              <path d="M32 124 C54 62 76 150 96 80" stroke-linecap="round" stroke-width="7" />
            </g>
          </g>
        </svg>

        <div class="phone phone-back" aria-hidden="true">
          <img :src="withBase('/screenshots/home.png')" alt="" width="822" height="1720" />
        </div>
        <div class="phone phone-front">
          <img
            :src="withBase('/screenshots/third.png')"
            alt="Find the third game screen with two given cards and six options"
            width="822"
            height="1720"
            fetchpriority="high"
          />
        </div>
      </div>
    </div>

    <div class="proof-strip">
      <div class="wrap proof-grid">
        <div class="proof-item"><strong>81</strong><span>cards in the full deck</span></div>
        <div class="proof-item"><strong>3</strong><span>ways to play</span></div>
        <div class="proof-item"><strong>2–6</strong><span>local players</span></div>
        <div class="proof-item"><strong>Top 10</strong><span>per round format, stored locally</span></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  background:
    radial-gradient(760px 480px at 84% 8%, rgba(255, 200, 87, 0.1), transparent 68%),
    radial-gradient(640px 420px at 10% 100%, rgba(143, 231, 180, 0.06), transparent 70%),
    linear-gradient(170deg, #123f37 0%, #0b2d28 52%, #082824 100%);
  border-bottom: 1px solid rgba(244, 248, 244, 0.08);
  overflow: clip;
}

.hero-inner {
  display: grid;
  grid-template-columns: minmax(0, 1.06fr) minmax(0, 0.94fr);
  align-items: center;
  gap: 48px;
  padding-top: 64px;
  padding-bottom: 56px;
}

.hero-copy {
  position: relative;
  z-index: 2;
  max-width: 600px;
}

h1 {
  margin: 18px 0 10px;
  font-size: clamp(4.8rem, 10vw, 8.5rem);
  font-weight: 850;
  line-height: 0.84;
  letter-spacing: -0.035em;
  color: var(--ink);
}

.period {
  display: inline-block;
  width: 0.13em;
  height: 0.13em;
  margin-left: 0.06em;
  border-radius: 999px;
  background: var(--gold);
  vertical-align: baseline;
}

.hero-tagline {
  margin: 0 0 16px;
  font-size: clamp(1.25rem, 2.2vw, 1.65rem);
  font-weight: 650;
  letter-spacing: -0.015em;
  color: var(--mint);
}

.hero-lead {
  margin: 0 0 28px;
  max-width: 51ch;
  color: var(--text-2);
  font-size: 1.06rem;
  line-height: 1.7;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 22px;
}

.hero-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 16px;
  margin: 0;
  color: var(--text-3);
  font-size: 0.8rem;
}

.hero-meta .version {
  color: var(--text-2);
  font-weight: 650;
}

.hero-meta a {
  color: var(--mint);
  font-weight: 650;
  text-decoration: none;
}

.hero-meta a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.hero-visual {
  position: relative;
  justify-self: end;
  width: 100%;
  max-width: 470px;
  height: 590px;
}

.hero-symbols {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  color: rgba(244, 248, 244, 0.1);
  pointer-events: none;
}

.sym-gold {
  color: rgba(255, 200, 87, 0.3);
}

.sym-sky {
  color: rgba(143, 213, 255, 0.22);
}

.sym-mint {
  color: rgba(143, 231, 180, 0.22);
}

.phone {
  border-radius: 34px;
  padding: 7px;
  background: linear-gradient(155deg, #285a51 0%, #0c2a26 55%, #071f1c 100%);
  box-shadow:
    0 36px 72px -28px rgba(0, 0, 0, 0.9),
    inset 0 0 0 1px rgba(255, 255, 255, 0.14);
}

.phone img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 27px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: #071e1b;
}

.phone-front {
  position: absolute;
  top: 6px;
  right: 12px;
  z-index: 2;
  width: 264px;
  transform: rotate(2.4deg);
}

.phone-back {
  position: absolute;
  top: 74px;
  left: 0;
  z-index: 1;
  width: 212px;
  transform: rotate(-6.5deg);
  opacity: 0.9;
}

.proof-strip {
  position: relative;
  border-top: 1px solid rgba(244, 248, 244, 0.09);
  background: rgba(5, 28, 25, 0.42);
}

.proof-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.proof-item {
  display: flex;
  align-items: baseline;
  gap: 9px;
  padding: 18px 0;
  min-width: 0;
}

.proof-item + .proof-item {
  padding-left: 24px;
  border-left: 1px solid rgba(244, 248, 244, 0.09);
}

.proof-item strong {
  color: var(--gold);
  font-size: 1.18rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  white-space: nowrap;
}

.proof-item span {
  color: var(--text-2);
  font-size: 0.82rem;
  line-height: 1.35;
}

@media (max-width: 1000px) {
  .hero-inner {
    grid-template-columns: 1fr;
    gap: 28px;
    padding-top: 44px;
    padding-bottom: 44px;
  }

  .hero-copy {
    max-width: 640px;
  }

  .hero-visual {
    justify-self: center;
    max-width: 420px;
    height: 520px;
  }

  .phone-front {
    width: 236px;
    right: 20px;
  }

  .phone-back {
    width: 188px;
    top: 68px;
    left: 20px;
  }
}

@media (max-width: 720px) {
  .hero-inner {
    padding-top: 30px;
    padding-bottom: 34px;
    gap: 24px;
  }

  h1 {
    font-size: clamp(4.3rem, 26vw, 6.5rem);
  }

  .hero-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .hero-actions .btn {
    width: 100%;
  }

  .hero-visual {
    height: auto;
    max-width: 280px;
  }

  .hero-symbols,
  .phone-back {
    display: none;
  }

  .phone-front {
    position: relative;
    top: auto;
    right: auto;
    width: 100%;
    transform: none;
  }

  .proof-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .proof-item {
    padding: 13px 0;
  }

  .proof-item:nth-child(3) {
    padding-left: 0;
    border-left: 0;
    border-top: 1px solid rgba(244, 248, 244, 0.09);
  }

  .proof-item:nth-child(4) {
    border-top: 1px solid rgba(244, 248, 244, 0.09);
  }
}
</style>
