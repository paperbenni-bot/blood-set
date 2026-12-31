// Copies the README screenshots into the VitePress public directory before dev/build.
import { cpSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const siteDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const repoDir = resolve(siteDir, '..')
const source = join(repoDir, 'screenshots')
const dest = join(siteDir, 'public', 'screenshots')

const files = [
  'home.png',
  'options.png',
  'leaderboard.png',
  'update.png',
  'game.png',
  'hint.png',
  'picked.png',
  'invalid.png',
  'confirm.png',
  'game-over.png',
  'third.png',
  'third-hint.png',
  'third-over.png',
  'who.png',
  'wrong.png',
  'multi-over.png',
  'multi-detail.png',
  'landscape-home.png',
  'landscape-game.png',
  'landscape-game-over.png'
]

rmSync(dest, { recursive: true, force: true })
mkdirSync(dest, { recursive: true })
for (const file of files) {
  cpSync(join(source, file), join(dest, file))
}
