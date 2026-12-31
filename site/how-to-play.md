---
title: How to play · Set
description: Set rules, modes, hints, penalties and local leaderboards.
---

# How to play

Set is a card game of sharp eyes. The deck has **81 unique cards**, and every card has four attributes:

| Attribute | Values |
| --- | --- |
| Shape | diamond, oval, squiggle |
| Colour | red, green, purple |
| Shading | solid, striped, open |
| Count | one, two, three |

Three cards form a **set** when every attribute is either the same on all three cards or different on all three cards. That is the whole rule.

If two cards are fixed, there is exactly one card in the deck that completes the set. The game never asks you to guess.

## Modes

### Full game

The complete 81-card deck on one table. Choose **27, 54 or 81 cards**, or race a **2, 5 or 10 minute** clock. Twelve cards are dealt face up; when the table has no set, three more cards are dealt automatically.

- Wrong triple: timed rounds lose **5 seconds**; count-limited rounds lose **1 point** (or show `MISS` at zero).
- Hints: the first press outlines one card of a set, the second adds another, and the third reveals the whole set. Each new hint stage devalues the next set you find.
- The round ends when the deck has no set left, or when the timer reaches zero.

### Find the third

Two cards of a set are shown, with six possible cards beneath them. Pick the one card that completes the set.

- **Timed round (2, 5 or 10 minutes):** score as many points as possible before the clock runs out. A clean find is **1 point**, a find after one hint is **0.5**, and a find after two or more hints is **0**. A wrong answer costs **5 seconds** from the countdown and adds a miss.
- **Puzzle-count round (10, 20 or 30 puzzles):** a time race. Finish every puzzle as quickly as possible. A wrong answer adds **5 seconds** to your time and a miss; you stay on the same puzzle until you answer it correctly. Each hint adds **3 seconds** and rules out one wrong option. Fixed-count rounds are ranked purely by adjusted finish time, then fewer misses, then fewer hints.

### Multiplayer

Pass-and-play for **2 to 6 players** on one shared table. Whoever spots a set taps the three cards, then taps their name on the full-screen attribution grid to claim it. Player-name fields show a muted `Player 1`, `Player 2`… placeholder while untouched; type to replace it or keep it as the default name.

- Hinted finds are devalued just like solo play.
- A wrong triple triggers the same red mistake animation, then asks **“Who picked it?”** Tapping a name subtracts **1 point** from that player (scores can go negative).
- The round ends with a ranked **final standings** sheet: the winner or co-winners are called out at the top, and every player row shows their placement, score, sets found and misses. Tied scores share a placement.
- Tap any player row to see every set they found as a miniature three-card strip with its points and whether it was hinted. **Results** (or Back) returns to the standings.
- New Game and Play Again reset scores and found-set history but keep the player roster. The round-complete screen also has a visible **Home** action next to Play Again.

## Hints and penalties at a glance

| Mode | Wrong answer | Hint cost |
| --- | --- | --- |
| Timed Full game | −5 seconds from countdown | Devalues next set; −3 seconds per new hint stage |
| Count-limited Full game | −1 point (or `MISS` at zero) | Devalues next set |
| Timed Find the third | −5 seconds from countdown + miss | Devalues next find; −3 seconds from countdown |
| Count-limited Find the third | +5 seconds time + miss, same puzzle | +3 seconds time and rules out one option |
| Multiplayer | −1 point for whoever picked it | Devalues next set; no time cost |

## Leaderboards

Solo **Full game** and **Find the third** each have a separate local top 10 for every round length:

- **Timed formats** (both modes) rank by points, then fewer misses, fewer hints and faster time.
- **Find-the-third puzzle-count formats** rank by adjusted finish time (wrong answers add 5 seconds, hints add 3 seconds), then fewer misses, then fewer hints.
- **Full game card-limited formats** (27, 54 or 81 cards) rank by raw finish time, then fewer misses, fewer hints and score. Ending the deck early with stranded cards is allowed and can win.

Scores and preferences stay on your device. On Android the profile lives in the app's private storage; on Linux it is in `~/.cache/set-practice/profile.json`. There is no account and no network needed to play. The optional updater checks GitHub releases when you ask it to (or at startup).

## Android and Linux

- **Android:** arm64-v8a APK, Android 9 (API 28) or newer with Vulkan 1.1. Enable installing unknown apps when opening the APK. The home screen has a manual **Check for updates** action.
- **Linux x86_64:** one self-contained executable. Needs a Vulkan driver and the usual desktop libraries (Wayland/X11, xkbcommon, FreeType, HarfBuzz, Fontconfig). The Linux build can install updates by replacing its own binary and restarting.

[Download the latest release](/#download) · [Source on GitHub](https://github.com/paperbenni-bot/blood-set)
