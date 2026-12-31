<script setup>
import { onBeforeUnmount, ref } from 'vue'
import { withBase } from 'vitepress'

const version = import.meta.env.VITE_APP_VERSION || 'dev'
const versionCode = import.meta.env.VITE_VERSION_CODE || ''
const apkUrl =
  'https://github.com/paperbenni-bot/blood-set/releases/latest/download/set-practice.apk'
const linuxUrl =
  'https://github.com/paperbenni-bot/blood-set/releases/latest/download/set-practice-linux-x86_64'
const linuxCommand = 'chmod +x set-practice-linux-x86_64 && ./set-practice-linux-x86_64'

const copied = ref(false)
let timer

async function copyCommand() {
  try {
    await navigator.clipboard.writeText(linuxCommand)
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => {
      copied.value = false
    }, 1800)
  } catch {
    copied.value = false
  }
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <section id="download" class="download-section">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow"><span class="eyebrow-dot"></span>Download</p>
        <h2>Take a seat.</h2>
        <p class="section-lead">
          The same game on your phone or desktop, built from one Blood core. Both files ship
          together with every release.
        </p>
      </div>

      <div class="download-grid">
        <article class="platform-card">
          <header class="platform-head">
            <div class="platform-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
                <rect x="6" y="2.5" width="12" height="19" rx="2.6" />
                <path d="M10 18.5h4" />
              </svg>
            </div>
            <div>
              <p class="platform-kicker">Android</p>
              <h3>Install the APK</h3>
            </div>
          </header>

          <p class="platform-copy">
            Signed APK for arm64 phones. Full game, Find the third with saved leaders and
            local multiplayer, with an in-app updater.
          </p>

          <ul class="platform-notes">
            <li>Android 9 (API 28) or newer</li>
            <li>arm64-v8a with Vulkan 1.1</li>
            <li>Enable “install unknown apps” when opening</li>
          </ul>

          <div class="platform-action">
            <a class="btn btn-gold btn-block" :href="apkUrl">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M5 20h14" />
              </svg>
              Download set-practice.apk
            </a>
            <p class="platform-foot">Version v{{ version }}<template v-if="versionCode"> · build {{ versionCode }}</template></p>
          </div>
        </article>

        <article class="platform-card">
          <header class="platform-head">
            <div class="platform-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="16" rx="2.4" />
                <path d="m8 9 3 3-3 3M13 15h4" />
              </svg>
            </div>
            <div>
              <p class="platform-kicker">Linux x86_64</p>
              <h3>One self-contained binary</h3>
            </div>
          </header>

          <p class="platform-copy">
            The same modes, round lengths and saved leaderboard in a single executable, with
            wgpu-native and the Blood runtime linked in.
          </p>

          <ul class="platform-notes">
            <li>Vulkan driver and standard desktop libraries</li>
            <li>Wayland or X11, FreeType, HarfBuzz, Fontconfig</li>
            <li>Settings and scores live in ~/.cache/set-practice</li>
          </ul>

          <div class="command">
            <code><span>chmod +x set-practice-linux-x86_64</span><span>./set-practice-linux-x86_64</span></code>
            <button
              class="copy-btn"
              type="button"
              :aria-label="copied ? 'Command copied' : 'Copy Linux command'"
              @click="copyCommand"
            >
              <svg v-if="!copied" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="8" y="8" width="11" height="12" rx="2" />
                <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2" />
              </svg>
              <span>{{ copied ? 'Copied' : 'Copy' }}</span>
            </button>
          </div>

          <div class="platform-action">
            <a class="btn btn-gold btn-block" :href="linuxUrl">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M5 20h14" />
              </svg>
              Download Linux binary
            </a>
            <p class="platform-foot">Version v{{ version }} · x86_64 executable</p>
          </div>
        </article>
      </div>

      <div class="download-links">
        <a href="https://github.com/paperbenni-bot/blood-set/releases">All releases</a>
        <a href="https://github.com/paperbenni-bot/blood-set/blob/main/README.md">README on GitHub</a>
        <a href="https://github.com/paperbenni-bot/blood-set">Source</a>
        <a :href="withBase('/version.json')">version.json</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.download-section {
  padding: clamp(64px, 9vw, 104px) 0 72px;
  border-top: 1px solid rgba(244, 248, 244, 0.07);
  background:
    radial-gradient(700px 380px at 50% 100%, rgba(255, 200, 87, 0.06), transparent 70%),
    #082824;
}

.download-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  margin-top: 40px;
}

.platform-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 28px;
  border-radius: 20px;
  border: 1px solid rgba(244, 248, 244, 0.11);
  background: linear-gradient(180deg, rgba(17, 57, 50, 0.9), rgba(11, 41, 37, 0.94));
}

.platform-head {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 18px;
}

.platform-icon {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 14px;
  color: var(--gold);
  background: rgba(255, 200, 87, 0.09);
  border: 1px solid rgba(255, 200, 87, 0.15);
}

.platform-kicker {
  margin: 0 0 3px;
  color: var(--mint);
  font-size: 0.7rem;
  font-weight: 750;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.platform-head h3 {
  margin: 0;
  color: var(--ink);
  font-size: 1.28rem;
  font-weight: 750;
  letter-spacing: -0.02em;
}

.platform-copy {
  margin: 0 0 16px;
  color: var(--text-2);
  font-size: 0.93rem;
  line-height: 1.68;
}

.platform-notes {
  display: grid;
  gap: 8px;
  margin: 0 0 22px;
  padding: 0;
  list-style: none;
}

.platform-notes li {
  display: flex;
  gap: 10px;
  color: var(--text-2);
  font-size: 0.83rem;
  line-height: 1.4;
}

.platform-notes li::before {
  content: '';
  flex: 0 0 auto;
  width: 5px;
  height: 5px;
  margin-top: 0.43em;
  border-radius: 50%;
  background: var(--gold);
}

.command {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 16px;
  padding: 8px 8px 8px 13px;
  border-radius: 12px;
  background: #061f1b;
  border: 1px solid rgba(244, 248, 244, 0.09);
}

.command code {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
  color: #cfe9df;
  font-family: var(--vp-font-family-mono);
  font-size: 0.72rem;
  line-height: 1.55;
  white-space: nowrap;
}

.command code span {
  overflow: hidden;
  text-overflow: ellipsis;
}

.copy-btn {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 9px;
  border: 1px solid rgba(244, 248, 244, 0.15);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-2);
  font: inherit;
  font-size: 0.72rem;
  font-weight: 650;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.copy-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: var(--ink);
}

.platform-action {
  margin-top: auto;
}

.platform-card .btn-block {
  margin-top: 0;
}

.platform-foot {
  margin: 10px 0 0;
  color: var(--text-3);
  font-size: 0.76rem;
  text-align: center;
}

.download-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px 24px;
  margin-top: 34px;
  font-size: 0.84rem;
}

.download-links a {
  color: var(--text-2);
  font-weight: 600;
  text-decoration: none;
}

.download-links a:hover {
  color: var(--mint);
  text-decoration: underline;
  text-underline-offset: 3px;
}

@media (max-width: 820px) {
  .download-grid {
    grid-template-columns: minmax(0, 1fr);
    margin-top: 30px;
  }

  .platform-card {
    padding: 22px;
  }
}
</style>
