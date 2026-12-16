<p align="center">
  <a href="https://sez09.github.io/frontier-tiles/"><img src="docs/media/banner.png" alt="Frontier Tiles: three phones showing the Prehistoric map, a capital falling, and the Modern map" width="100%"></a>
</p>

<p align="center">
  <b>Answer a question. Take some land. Watch your colour spread.</b><br>
  A map-conquest quiz game for your phone's browser. Nothing to install, no account.
</p>

<p align="center">
  <a href="https://sez09.github.io/frontier-tiles/"><img src="docs/media/play.png" alt="Play in your browser" width="230"></a><br>
  <a href="https://sez09.github.io/frontier-tiles/">sez09.github.io/frontier-tiles</a> · <a href="ABOUT.md">How the game works</a>
</p>

> This is an early playtest with two eras. All pictures and clips here are from the real game.

## See it move

| Answer and take land | Wake the mammoths | Break a capital |
|:---:|:---:|:---:|
| <img src="docs/media/attack.gif" alt="A right answer spreads the player's colour over part of a land" width="250"> | <img src="docs/media/charge.gif" alt="Tapping fast to call a mammoth charge, which then takes part of an island" width="250"> | <img src="docs/media/capital.gif" alt="A last right answer breaks a capital's wall and a smiling mushroom cloud appears" width="250"> |
| One question, one bite of land. | Power-ups need a quick minigame. | Capitals fall last, and loudly. |

## Two eras, two worlds

Win the first map and the world changes around you. Your old map becomes one land on a bigger one.

| Prehistoric | The change | Modern |
|:---:|:---:|:---:|
| <img src="docs/media/map.png" alt="The Prehistoric map with tribes, tents and trees" width="250"> | <img src="docs/media/new-era.gif" alt="A wave turns the Prehistoric map into the Modern one" width="250"> | <img src="docs/media/modern.png" alt="The Modern map of western Europe with landmarks" width="250"> |
| 9 lands, 3 tribes, lots of fire | Your power-ups change too | 18 lands, 3 governments, tanks |

Yes, the lands really are called Floorence, Mad Grid and Parisn't.

## Seven power-ups, and each one evolves

| | Prehistoric | | Modern | What it does |
|:---:|---|:---:|---|---|
| <img src="docs/media/icons/mammoth-charge.svg" width="44" alt=""> | Mammoth charge | <img src="docs/media/icons/air-strike.svg" width="44" alt=""> | Air strike | Takes a big part of one land |
| <img src="docs/media/icons/wildfire.svg" width="44" alt=""> | Wildfire | <img src="docs/media/icons/rocket-rain.svg" width="44" alt=""> | Rocket rain | Takes part of up to 3 lands |
| <img src="docs/media/icons/raft-raid.svg" width="44" alt=""> | Raft raid | <img src="docs/media/icons/paratroopers.svg" width="44" alt=""> | Paratroopers | Takes part of a land far away |
| <img src="docs/media/icons/wise-elder.svg" width="44" alt=""> | Wise elder | <img src="docs/media/icons/spy-satellite.svg" width="44" alt=""> | Spy satellite | Removes wrong answers |
| <img src="docs/media/icons/pit-trap.svg" width="44" alt=""> | Pit trap | <img src="docs/media/icons/minefield.svg" width="44" alt=""> | Minefield | Turns your mistakes into hits |
| <img src="docs/media/icons/hide-shield.svg" width="44" alt=""> | Hide shield | <img src="docs/media/icons/missile-dome.svg" width="44" alt=""> | Missile dome | Blocks your mistakes |
| <img src="docs/media/icons/ice-age.svg" width="44" alt=""> | Ice age | <img src="docs/media/icons/blackout.svg" width="44" alt=""> | Blackout | Stops the clocks |

## More to find

| Pick your risk | Calm a revolt | Make a deal |
|:---:|:---:|:---:|
| <img src="docs/media/slider.png" alt="The attack size slider set to 60 percent" width="230"> | <img src="docs/media/outbreak.png" alt="A land in revolt with a countdown ring" width="230"> | <img src="docs/media/traveller.png" alt="A traveller offers a power-up for a piece of land" width="230"> |
| Attack with many questions at once. | You have 25 seconds. | A power-up for a piece of land? |

The full rules, numbers and tips are in **[ABOUT.md](ABOUT.md)**.

## What is done and what is planned

| ✅ In the game now | 🔜 Planned, not in the game |
|---|---|
| 2 eras with 27 lands in total | More eras, up to a whole world map |
| 300 questions in English | More languages |
| 7 power-ups and 5 power-up minigames | More kinds of attack minigames |
| 6 random events, capital sieges and the Last Frontier | A new start with a bonus after the whole world |
| 6 tribes and governments, 3 permanent upgrades | A mobile game made in Unity |
| Tutorial, sound, music and saved progress | Release dates: TBD |

Last updated: 2026-12-16 (GMT+3). See the [full plan](ABOUT.md#planned-not-in-the-game-yet).

---

# Under the hood

The game is plain HTML, CSS and JavaScript. There is no framework, no package and no build step.

- The map is drawn on a canvas, and the borders are grown from points by the code.
- All sound and music is made in code with the Web Audio API. There are no audio files.
- The game's art is drawn in code as SVG and canvas shapes. The pictures in `docs/` are only for these pages.
- Progress is saved in the browser with `localStorage`.
- Fonts come from Google Fonts. GitHub Pages hosts the site.

**To run it:** download the repo and open `index.html` in a browser.

| File | What it does |
|---|---|
| [`index.html`](index.html) | The whole game: page, styles, rules, drawing, sound, events and minigames |
| [`questions.js`](questions.js) | All questions, one per line |
| [`eras.js`](eras.js) | Eras, tribes and governments, upgrades and power-ups |
| [`maps.js`](maps.js) | One map per era: coastlines, lands, capitals and sea routes |
| [`ABOUT.md`](ABOUT.md) | The game explained, for players and the team |
| `docs/media/` | Pictures and clips for these pages |

## Make it yours

### Add a question

This is the easiest change. Add one line to `questions.js`:

```
difficulty | question | RIGHT answer | wrong answer | wrong answer
1 | How many legs does a spider have? | 8 | 6 | 10
```

Difficulty is 1 (easy), 2 (medium) or 3 (hard). Put the right answer first. The game shuffles them.

> [!WARNING]
> A broken line is skipped without any message. Check that each line has exactly five parts, and do not use `|` or a backtick inside a question.

<details>
<summary><b>Change a map</b></summary>
<br>

Edit `maps.js`. Each land has:

| Field | Meaning |
|---|---|
| `n` | Name |
| `at` | Position as `[longitude, latitude]` |
| `more` | Extra points the land spreads from (optional) |
| `g` | Country number, starting at 0. Use -1 for the home land |
| `l` | Landmark picture. It must be a name from `MARK` in `index.html` |
| `cap` | Set to 1 for a capital |
| `final` | Set to 1 for the last capital |

- The home land must be first in the list.
- The last capital must belong to the last country in `countries`. The rival always gets that country.
- `sea` lists pairs of lands joined by water. The names must match the land names exactly.
- `homeShapes` draws the home land with its own coastline. The Modern map uses it to show the old Prehistoric map.
- If you change the number of lands in a map, players who are in that era lose their whole save.

</details>

<details>
<summary><b>Change or add an era</b></summary>
<br>

To change an era, edit its entry in `eras.js`: name, colours, hits per land (`hits`), seconds per question (`seconds`), music speed (`tempo`) and governments (`govs`).

Adding an era also needs code changes:

1. Add an era to `ERAS` in `eras.js`. Give each government a new `id`. `attack` must be a name from `UNIT` in `index.html`.
2. Add a map to `MAPS` in `maps.js`, in the same position.
3. Add one more name and picture to every upgrade in `POWERS` and every power-up in `CARDS`.
4. Add one more number to every `weak` and `full` list, and to `near` and `bite`.
5. Add one more animation to `strike`, `spill`, `land` and `capital` in `SHOW`, in `index.html`.
6. Add the era's page colours and font in the styles of `index.html`.
7. Optional: add a song to `SONG`. Without one, the era uses the last song.

</details>

<details>
<summary><b>Change the balance, minigames and events</b></summary>
<br>

These are all in `index.html`:

- `T`, at the top of the script under TUNING, holds most balance numbers.
- `GAMES` holds attack minigames. Only the quiz exists now. A new one also needs `askOne` changed, because it always starts the quiz.
- `CASTS` holds the short minigames for using power-ups.
- `EVENTS` holds the random events.

</details>

<details>
<summary><b>Test and publish</b></summary>
<br>

- **Menu** in the game has cheats, a button for each event, and a simulator for four player types. Cheats show up in the copied results.
- Adding `?sim` to the link gives access to `window.SIM` in the browser console.
- There are no automated tests.

To publish:

1. If you changed a `.js` file, raise the number after `?v=` for it near the end of `index.html`. This stops browsers from using the old file.
2. Commit and push to `main`.
3. GitHub Pages updates the live site, usually within a few minutes.

</details>

## Playtesting

Played it? Open **Menu**, tap **Copy my results** and send us the text. The game sends nothing by itself. The text holds play times, scores, power-ups, events, cheats, screen size and device type.

Where to send it: TBD · License: TBD · Contribution rules: TBD
