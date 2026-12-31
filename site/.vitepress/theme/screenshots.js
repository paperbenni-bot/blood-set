export const categories = [
  { id: 'all', label: 'All' },
  { id: 'menus', label: 'Home & menus' },
  { id: 'full', label: 'Full game' },
  { id: 'third', label: 'Find the third' },
  { id: 'multi', label: 'Multiplayer' },
  { id: 'landscape', label: 'Landscape' }
]

export const screenshots = [
  {
    id: 'home',
    file: 'home.png',
    title: 'Home',
    category: 'menus',
    alt: 'Home menu with Full game, Find the third, Multiplayer, Leaderboard, Check for updates and tappable Version link',
    caption: 'Three modes and reachable controls on one home screen.'
  },
  {
    id: 'options',
    file: 'options.png',
    title: 'Round length',
    category: 'menus',
    alt: 'Game options: choose a time limit or card/puzzle count before starting',
    caption: '2, 5 or 10 minutes, or a fixed count.'
  },
  {
    id: 'leaderboard',
    file: 'leaderboard.png',
    title: 'Leaderboard',
    category: 'menus',
    alt: 'Saved top 10 leaderboards with mode tabs for Find the third and Full game',
    caption: 'Per-format top 10s, saved on this device.'
  },
  {
    id: 'update',
    file: 'update.png',
    title: 'Updates',
    category: 'menus',
    alt: 'Update banner at the top with an Install button',
    caption: 'Optional GitHub release updates in the app.'
  },
  {
    id: 'game',
    file: 'game.png',
    title: 'Full game',
    category: 'full',
    alt: 'Full game: compact stats bar with separators, deck board',
    caption: 'The full 81-card deck with a compact stats bar.'
  },
  {
    id: 'hint',
    file: 'hint.png',
    title: 'Progressive hint',
    category: 'full',
    alt: 'First hint in Full game: one card outlined in blue',
    caption: 'One card outlined per hint; the third shows the set.'
  },
  {
    id: 'picked',
    file: 'picked.png',
    title: 'Picked cards',
    category: 'full',
    alt: 'Two cards picked, outlined in gold',
    caption: 'Pick two cards, then choose a third.'
  },
  {
    id: 'invalid',
    file: 'invalid.png',
    title: 'Wrong triple',
    category: 'full',
    alt: 'A wrong triple turns red',
    caption: 'A wrong triple flashes red and clears.'
  },
  {
    id: 'confirm',
    file: 'confirm.png',
    title: 'New Game guard',
    category: 'full',
    alt: 'New Game confirmation popup',
    caption: 'A guard before starting a new round.'
  },
  {
    id: 'game-over',
    file: 'game-over.png',
    title: 'Game over',
    category: 'full',
    alt: 'Game over panel with final stats, Play Again, Leaderboard and Home buttons',
    caption: 'Final stats, Play Again, Leaderboard or back Home.'
  },
  {
    id: 'third',
    file: 'third.png',
    title: 'Find the third',
    category: 'third',
    alt: 'Find the third: two given cards and six options',
    caption: 'Two given cards; pick the one that completes the set.'
  },
  {
    id: 'third-hint',
    file: 'third-hint.png',
    title: 'Hint in a race',
    category: 'third',
    alt: 'Find-the-third hint rules out one wrong option',
    caption: 'Rules out one option and adds 3 seconds.'
  },
  {
    id: 'third-over',
    file: 'third-over.png',
    title: 'Top 10 time',
    category: 'third',
    alt: 'Find-the-third round over: top 10 name prompt, Play Again, Leaderboard and Home buttons',
    caption: 'Save your name when you reach the top 10.'
  },
  {
    id: 'who',
    file: 'who.png',
    title: 'Who found it?',
    category: 'multi',
    alt: 'Full-screen player zones asking who found the set',
    caption: 'Tap a name zone to claim the set.'
  },
  {
    id: 'wrong',
    file: 'wrong.png',
    title: 'Wrong set',
    category: 'multi',
    alt: 'Wrong set animation before the who-picked-it zones open',
    caption: 'Wrong triple, then pick who did it.'
  },
  {
    id: 'multi-over',
    file: 'multi-over.png',
    title: 'Final standings',
    category: 'multi',
    alt: 'Multiplayer final standings: winner headline, ranked players with scores and set counts',
    caption: 'Winner headline, ranked placements, scores and set counts.'
  },
  {
    id: 'multi-detail',
    file: 'multi-detail.png',
    title: 'Sets found',
    category: 'multi',
    alt: 'Multiplayer player breakdown: sets found as miniature three-card strips with points and hint labels',
    caption: 'Tap any player to see every set they found.'
  },
  {
    id: 'landscape-home',
    file: 'landscape-home.png',
    title: 'Home in landscape',
    category: 'landscape',
    alt: 'Home menu in landscape: brand, actions and version on the left, mode list on the right',
    caption: 'Home adapts to wide screens with actions and modes side by side.'
  },
  {
    id: 'landscape-game',
    file: 'landscape-game.png',
    title: 'Full game in landscape',
    category: 'landscape',
    alt: 'Full game in landscape: wide card grid with compact status, Hint and New Game in one footer row',
    caption: 'The game board and one-row footer use the full landscape width.'
  },
  {
    id: 'landscape-game-over',
    file: 'landscape-game-over.png',
    title: 'Game over in landscape',
    category: 'landscape',
    alt: 'Landscape game over panel with final stats, score prompt and stacked Play Again, Home and Leaderboard buttons',
    caption: 'Stats and score prompt sit beside stacked post-game actions.'
  }
]
