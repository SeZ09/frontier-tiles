<p align="center"><img src="docs/media/banner.png" alt="Frontier Tiles" width="100%"></p>

# How Frontier Tiles works

You start with one land. You answer short quiz questions to take the lands around it, until the whole map is yours.

**[Play it](https://sez09.github.io/frontier-tiles/)** · [README](README.md) · Last updated: 2026-12-16 (GMT+3)

| In a hurry | |
|---|---|
| **What you do** | Answer questions, take land, choose your risk |
| **Players** | One, against the game |
| **One question** | About 8 seconds, with 3 answers |
| **One era** | About 10 to 20 minutes |
| **Plays on** | Phone browser. Also runs on a computer |
| **State** | Early playtest with 2 eras |

## Contents

**✅ In the game now**

1. [The idea](#1-the-idea)
2. [Your first minute](#2-your-first-minute)
3. [Attacking](#3-attacking)
4. [Power-ups](#4-power-ups)
5. [Capitals](#5-capitals)
6. [Events](#6-events)
7. [Winning and losing](#7-winning-and-losing)
8. [Eras, tribes and governments](#8-eras-tribes-and-governments)
9. [Tips](#9-tips)
10. [The numbers](#10-the-numbers)
11. [Who it is for, and where it runs](#11-who-it-is-for-and-where-it-runs)
12. [Questions and answers](#12-questions-and-answers)

**🔜 Not in the game yet**

- [Planned](#planned-not-in-the-game-yet)

---

# ✅ In the game now

## 1. The idea

Work a little, then get a reward you can see. Each question takes a few seconds, and a right answer spreads your colour over the map.

Why it should be fun:

- **You see it happen.** Every right answer changes the map.
- **You choose the risk.** Take one question at a time, or attack with many at once.
- **The power-ups are silly.** You call mammoths by tapping fast.
- **Weaker players still move forward.** A mistake normally costs less than a right answer earns.

The playtest is there to find out if this works.

## 2. Your first minute

<table>
<tr>
<td width="33%" align="center"><img src="docs/media/tribe.png" alt="Choosing between Hunters, Gatherers and Shamans" width="220"><br><b>1. Choose a tribe</b><br>Each has a strength and a weakness.</td>
<td width="33%" align="center"><img src="docs/media/map.png" alt="The map with glowing lands and three buttons" width="220"><br><b>2. Tap a glowing land</b><br>Or use a button at the bottom.</td>
<td width="33%" align="center"><img src="docs/media/attack.gif" alt="A right answer takes part of a land" width="220"><br><b>3. Answer</b><br>Take some land, then choose again.</td>
</tr>
</table>

That is the whole loop:

```mermaid
flowchart LR
    A[Choose a land] --> B[Answer]
    B -->|Right| C[Take part of it]
    B -->|Wrong| D[Lose some land]
    C --> E[Back to the map]
    D --> E
    E --> A
    E -.->|Sometimes| F[Random event]
    F -.-> E
```

## 3. Attacking

### Taking a land

- A land needs several right answers, called hits. Early lands need more hits and later lands need fewer.
- You keep the part you took, even if you attack somewhere else next.
- You can attack any land next to one you fully own, or one you already hold part of. Some lands are also joined by sea.
- Extra hits are wasted when a land falls.

### What a mistake costs

A normal mistake costs 40% of a normal hit. The game takes it from the first place it can:

```mermaid
flowchart LR
    A[Mistake] --> B[The land you are attacking]
    B -->|Not enough there| C[Another land of yours]
    C -->|No land to lose| D[Your home]
```

Capitals you hold are safe from this.

### Attack size

<table>
<tr>
<td width="50%" align="center"><img src="docs/media/slider.png" alt="Attack size slider at 60 percent" width="230"><br><b>Set the size</b></td>
<td width="50%" align="center"><img src="docs/media/big.png" alt="A big attack with three questions and a bonus for getting all right" width="230"><br><b>Answer them all in a row</b></td>
</tr>
</table>

| | Normal attack | Big attack |
|---|---|---|
| Questions | 1 | 2 or more, set by the slider |
| A mistake costs | The normal amount | Up to 100% more |
| All right | No bonus | A bonus bite of land |
| Leaving early | Not needed | **Retreat** unlocks after you fail about 40% of the questions |

### When it gets hard

- Questions start easy. Hard ones appear after about a third of the map.
- If you struggle, you get easy questions and 2 more seconds. You count as struggling after 3 mistakes in a row, or when most of your latest answers are wrong.
- After 75 questions in one era, enemies slowly get weaker.

## 4. Power-ups

You get one the first time you take a land, and one for every 5 questions you answer. You can hold 3, and each works once. If your hand is full, you do not get one for a land, and the 5-question one waits.

Using a power-up never starts a fight. They do not work on capitals or revolts.

### First, win the minigame

Each power-up starts with a few seconds of action. Do well for the full effect. Do badly and you get a weaker one.

| Tap fast | Hold and let go | Smash | Stop on the mark | Copy the signs |
|:---:|:---:|:---:|:---:|:---:|
| <img src="docs/media/charge.gif" alt="Tapping fast" width="150"> | <img src="docs/media/cast.png" alt="Holding to fill a bar" width="150"> | <img src="docs/media/cast-catch.png" alt="Smashing falling rocks" width="150"> | <img src="docs/media/cast-aim.png" alt="Stopping a moving marker" width="150"> | <img src="docs/media/cast-recall.png" alt="Repeating four signs" width="150"> |
| Charge, trap | Fire, ice | Shield | Raft | Elder |

### Then see what it does

The numbers are **weak / full**.

| Prehistoric | Effect | Modern | Effect |
|:---:|---|:---:|---|
| <img src="docs/media/icons/mammoth-charge.svg" width="52" alt=""><br>**Mammoth charge** | Takes 12% / 22% of a land | <img src="docs/media/icons/air-strike.svg" width="52" alt=""><br>**Air strike** | Takes 20% / 38% of a land. Full also takes 10% of its neighbours |
| <img src="docs/media/icons/wildfire.svg" width="52" alt=""><br>**Wildfire** | Takes 6% / 11% of up to 3 lands | <img src="docs/media/icons/rocket-rain.svg" width="52" alt=""><br>**Rocket rain** | Takes 10% / 18% of up to 3 lands |
| <img src="docs/media/icons/raft-raid.svg" width="52" alt=""><br>**Raft raid** | Takes 10% / 20% of any land, even far away | <img src="docs/media/icons/paratroopers.svg" width="52" alt=""><br>**Paratroopers** | Takes 16% / 32% of any land, even far away |
| <img src="docs/media/icons/wise-elder.svg" width="52" alt=""><br>**Wise elder** | Removes a wrong answer from 2 / 4 questions | <img src="docs/media/icons/spy-satellite.svg" width="52" alt=""><br>**Spy satellite** | Removes a wrong answer from 3 / 6 questions |
| <img src="docs/media/icons/pit-trap.svg" width="52" alt=""><br>**Pit trap** | Your next 1 / 2 mistakes hit the enemy | <img src="docs/media/icons/minefield.svg" width="52" alt=""><br>**Minefield** | Your next 1 / 2 mistakes hit the enemy harder |
| <img src="docs/media/icons/hide-shield.svg" width="52" alt=""><br>**Hide shield** | Blocks your next 1 / 2 mistakes | <img src="docs/media/icons/missile-dome.svg" width="52" alt=""><br>**Missile dome** | Blocks your next 2 / 3 mistakes |
| <img src="docs/media/icons/ice-age.svg" width="52" alt=""><br>**Ice age** | Stops the clocks for 2 / 4 questions | <img src="docs/media/icons/blackout.svg" width="52" alt=""><br>**Blackout** | Stops the clocks for 3 / 6 questions |

## 5. Capitals

<table>
<tr>
<td width="50%" align="center"><img src="docs/media/siege.png" alt="A siege question with a dark red screen" width="230"><br><b>The siege</b></td>
<td width="50%" align="center"><img src="docs/media/capital.gif" alt="A capital falls with a smiling mushroom cloud" width="230"><br><b>The capital falls</b></td>
</tr>
</table>

A capital opens when you hold all the other lands in its country. The last capital opens when you hold everything else.

| | Normal capital | Last capital |
|---|---|---|
| Walls | 1 | 3, one siege for each |
| To break a wall | 2 right before 2 mistakes | 3 right before 3 mistakes |
| Time | 1 second less | Less time for each wall |

If you lose a siege, you lose some land. Walls you broke stay broken.

## 6. Events

A random event can start after about 5 to 8 normal questions. Players who struggle get more helpful ones. Players who are ahead get more threats.

| | Event | What happens |
|:---:|---|---|
| 🎁 | **Golden land** | Hits on one land count double for 30 seconds |
| 🎁 | **Supply drop** | Tap falling crates to win a power-up or a home repair |
| 🎁 | **Lightning round** | Answer as many as you can in 10 seconds. Mistakes are free |
| 🎁 | **Traveller** | Trade a piece of your land for a power-up, or say no |
| ⚠️ | **Rival raid** | Get 2 right before 2 mistakes to defend a land. If you win, you can strike back |
| ⚠️ | **Outbreak** | A land revolts. You have 25 seconds to start calming it. Get 2 right before 2 mistakes, or most of it breaks away |

<p align="center"><img src="docs/media/outbreak.png" alt="A land in revolt with a countdown" width="220"> <img src="docs/media/traveller.png" alt="A traveller offering a trade" width="220"></p>

The Outbreak timer keeps running while you answer questions. It stops when the game is closed or in the background. Calming a revolt also repairs your home.

## 7. Winning and losing

### You win an era by taking every land

After Prehistoric, you choose one upgrade to keep. Then the world changes, and your old map becomes your home on a bigger one.

<table>
<tr>
<td width="33%" align="center"><img src="docs/media/upgrade.png" alt="Choosing a permanent upgrade" width="220"><br><b>Choose an upgrade</b></td>
<td width="33%" align="center"><img src="docs/media/new-era.gif" alt="The map changes era" width="220"><br><b>The era changes</b></td>
<td width="33%" align="center"><img src="docs/media/bigger-map.gif" alt="The view pulls back to show a bigger map" width="220"><br><b>The map grows</b></td>
</tr>
</table>

| | Prehistoric name | Modern name | Effect, forever |
|:---:|---|---|---|
| <img src="docs/media/icons/bigger-clubs.svg" width="40" alt=""> | Bigger clubs | Heavier tanks | Hits are 10% stronger |
| <img src="docs/media/icons/longer-fires.svg" width="40" alt=""> | Longer fires | Night shift | 1 more second to think |
| <img src="docs/media/icons/wooden-stakes.svg" width="40" alt=""> | Wooden stakes | Bunkers | Mistakes cost 10% less |

Finish Modern to finish the playtest.

### You lose an era by losing your home

Your home is only hit when you have no other land to lose. It can take 3 full hits. Then the **Last Frontier** starts:

```mermaid
flowchart TD
    A[Your home falls] --> B{3 right before 3 mistakes?}
    B -->|Yes| C[Home fully repaired]
    B -->|No| D{Try once more?}
    D -->|Watch a pretend ad| B
    D -->|No, or already used| E[This era starts again]
```

Finished eras and upgrades are always safe. No real ad is shown.

## 8. Eras, tribes and governments

There is one mode, **Conquest**: you against the game. There is no multiplayer.

| | Prehistoric | Modern |
|---|---|---|
| Map | 9 lands, shaped like Italy | 18 lands, western Europe |
| Capitals | 1 | 4 |
| Your army | A mob with clubs | Tanks |
| Last capital | Roam | Londone |

You choose a tribe or government at the start of each era. The other lands belong to the ones you did not choose, and each makes its land harder in its own way. Your rival always holds the last capital.

**Prehistoric tribes**

| Name | Good | Bad | Rival | When you attack them |
|:---:|---|---|---|---|
| <img src="docs/media/icons/hunters.svg" width="52" alt=""><br>Hunters | Every 4th right answer in a row hits double | Mistakes cost 10% more | Gatherers | Mistakes cost 20% more |
| <img src="docs/media/icons/gatherers.svg" width="52" alt=""><br>Gatherers | First mistake on every land is free | Hits are 10% weaker | Shamans | Lands take 1 more hit |
| <img src="docs/media/icons/shamans.svg" width="52" alt=""><br>Shamans | Start with a power-up, and easier minigames | 1 second less | Hunters | 1 second less |

**Modern governments**

| Name | Good | Bad | Rival | When you attack them |
|:---:|---|---|---|---|
| <img src="docs/media/icons/democracy.svg" width="52" alt=""><br>Democracy | Every 8th answer is a vote. Right hits double | A wrong vote costs double | Military rule | Lands take 1 more hit |
| <img src="docs/media/icons/military-rule.svg" width="52" alt=""><br>Military rule | Hits are 15% stronger | Mistakes cost 15% more | Technocracy | Mistakes cost 20% more |
| <img src="docs/media/icons/technocracy.svg" width="52" alt=""><br>Technocracy | Swap one question on every land | Mistakes cost 10% more | Democracy | 1 second less |

## 9. Tips

- Use a shield or a trap before a big attack. Both still work when mistakes cost more.
- Save a big attack for a golden land. Every right answer there counts double.
- Ice age and Blackout also stop the timer on a revolt.
- Finish a land before you start the next one. A fully owned land opens its neighbours and gives a power-up.
- Use your power-ups before your hand is full, so you do not miss new ones.
- Set the slider back to **Normal** when you get a run of hard questions.

## 10. The numbers

<details>
<summary><b>Show the balance numbers</b></summary>
<br>

| Rule | Number |
|---|---|
| Time for one question | 8 seconds, before bonuses. Never under 3.5 in a normal attack |
| Hits for a land, Prehistoric | 8 at first, down to 5.5 |
| Hits for a land, Modern | 6 at first, down to 3.5 |
| Cost of a normal mistake | 0.4 of a hit |
| Home | 3 hits |
| Free power-up | Every 5 questions |
| Bonus for a perfect big attack | One quarter of its questions, in hits |
| Losing a siege | 1.5 hits |
| A revolt that breaks away | Loses 60% of the land |
| Questions | 103 easy, 116 medium, 81 hard |

</details>

### How long an era takes

These numbers come from the game's simulator, run on 2026-12-16. They are not from real players. The simulator counts 5 seconds for each question.

| Right answers | Prehistoric | Modern |
|---|---|---|
| 50% | 113 questions, 16 min | 132 questions, 19 min |
| 65% | 81 questions, 12 min | 96 questions, 14 min |
| 75% | 68 questions, 10 min | 84 questions, 13 min |

Real playtest times: TBD

## 11. Who it is for, and where it runs

- People who want a quick, simple game on their phone.
- People who like quizzes or taking over maps, but do not want deep strategy.
- Right now, a small group of playtesters. Age rating: TBD

| Where | State |
|---|---|
| Phone browser, held upright | ✅ Made for this. Checked at phone screen sizes on a computer. Results on real phones: TBD |
| Computer browser | ✅ Runs and works with a mouse, but uses the phone layout |
| Phone app | 🔜 Planned |

## 12. Questions and answers

**Is my progress saved?**
Yes, in your browser on that device. It does not move to other devices.

**Do I need the internet?**
You need it to open the page. The fonts also load from the internet.

**Can my lands be attacked while I am away?**
No. Nothing happens while the game is closed.

**What does the game send about me?**
It sends no results by itself. **Copy my results** makes a text with your times, scores and device type, and you choose who gets it.

**How do I help?**
Play, open **Menu**, tap **Copy my results** and send the text to the team. Tell us where you got bored, what was unclear, and whether you used big attacks.

**Are the cheats in the Menu allowed?**
Yes. They are there for testing, and your results list the ones you used.

---

# Planned, not in the game yet

> [!IMPORTANT]
> Nothing below can be played today. Plans can change. Release dates: TBD

### The road of eras

| | Era | State |
|:---:|---|---|
| 1 | Prehistoric | ✅ Done |
| 2 | Farming and cities | 🔜 Planned |
| 3 | States | 🔜 Planned |
| 4 | Classical | 🔜 Planned |
| 5 | Early medieval | 🔜 Planned |
| 6 | Medieval | 🔜 Planned |
| 7 | Early modern | 🔜 Planned |
| 8 | Modern | ✅ Done, with western Europe only |
| 9 | Future | 🔜 Planned |
| 10 | New worlds | 🔜 Planned, for later |

Each new era should have its own look, attack animation, power-ups and governments. The map should grow until it covers the whole world by the Modern era.

### Everything else

| Plan | Details |
|---|---|
| **Mobile game in Unity** | Based on what this playtest shows. App stores: TBD |
| **More attack minigames** | Besides questions. Which ones: TBD |
| **A new start** | After the whole world is taken, with a permanent bonus and harder rivals |
| **More languages** | With questions for each one. Which ones: TBD |
| **Ads and purchases** | Ads every few rounds. Details: TBD. This web playtest has no ads and nothing to buy |

### Not planned

- Multiplayer. The game is meant to stay single-player.
