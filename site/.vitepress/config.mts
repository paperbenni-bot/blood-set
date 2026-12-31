import { defineConfig } from 'vitepress'

const rawBase = process.env.SITE_BASE ?? '/blood-set/'
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`
const description =
  'The card game Set for Android and Linux, written in Blood. Full game, Find the third with local top 10 leaderboards, and local multiplayer for 2–6 players.'

export default defineConfig({
  base,
  title: 'Set',
  titleTemplate: false,
  description,
  lang: 'en-US',
  appearance: false,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}logo.svg` }],
    ['meta', { name: 'theme-color', content: '#082824' }],
    ['meta', { property: 'og:title', content: 'Set — card game for Android and Linux' }],
    ['meta', { property: 'og:description', content: description }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:image', content: 'https://paperbenni-bot.github.io/blood-set/screenshots/third.png' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }]
  ],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Set',
    nav: [
      { text: 'Modes', link: '/#modes' },
      { text: 'Screenshots', link: '/#screenshots' },
      { text: 'How to play', link: '/how-to-play' },
      { text: 'Download', link: '/#download' }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/paperbenni-bot/blood-set' }
    ],
    outline: {
      level: [2, 3],
      label: 'On this page'
    },
    footer: {
      message: 'Released under the MIT License. Written in Blood.',
      copyright: 'Copyright © 2026 paperbenni-bot'
    }
  }
})
