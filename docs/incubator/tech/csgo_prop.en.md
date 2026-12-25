---
title: "CS:GO Prop"
description: "A toy version of the Counter-Strike game timer: a keypad, a screen, a beep that speeds up and a round to win at home."
tags:
  - topic:electronics
  - topic:diy
  - type:how-to
  - status:seedling
---

# CS:GO prop

> csgo prop bomb

From the project sheet · **Level** 1 of 3 · **State** an idea, nobody has built it here yet

A game prop from Counter-Strike: a box with a keypad, a small screen and a speaker. Type the code and the round starts beeping. Type it again in time and you win. There's nothing in it but a toy's worth of electronics, and it's a good way to learn how to put many small parts into one project.

!!! warning "A game prop, for home"
    Make it look like a toy on purpose, and never take it outside. More on that [below](#careful-with).

## How it works

The Arduino is always in one of four moods, and it only moves between them when something happens. Programmers call this a **state machine**, and it's the one idea that keeps a project like this from turning into spaghetti.

```mermaid
stateDiagram-v2
    [*] --> Waiting
    Waiting --> Counting: code typed
    Counting --> Won: code typed again in time
    Counting --> Lost: time runs out
    Won --> Waiting: switch off and on
    Lost --> Waiting: switch off and on
```

In the game, the round gives you [40 seconds, and stopping the timer takes 10, or 5 with a kit](https://counterstrike.fandom.com/wiki/Bomb_Defusal). The code players know by heart is 7355608.

**Try it:** the round started 28 seconds ago and you have no kit. Can you still make it?

??? question "Check your answer"
    Yes, with 2 seconds to spare. There are 12 seconds left and you need 10.

## Parts

| Part | How many | What it does | From |
| --- | --- | --- | --- |
| Arduino Nano | 1 | Runs the game | Sheet |
| 3x4 keypad | 1 | Typing the code | Sheet |
| 16x2 LCD screen, I2C | 1 | Shows the stars and the time | Sheet |
| Toggle switch with a cover | 1 | On, off and new round | Sheet |
| DFPlayer Mini | 1 | Plays sounds from a card | Sheet |
| microSD card, up to 32 GB | 1 | Holds the sounds | Sheet |
| 8 Ω, 2 W speaker | 1 | Voice and effects | Sheet |
| 5 mm red LED | 1 | Blinks with the beep | Sheet |
| Active buzzer | 1 | The beep | Sheet |
| 220 Ω resistor | 1 | Protects the LED | Added |
| 1 kΩ resistor | 1 | Goes on the wire into the DFPlayer | Added |
| USB power bank | 1 | Power, instead of the 7.4 V battery and barrel jack in the sheet | Added |

**Why a power bank:** everything here runs on 5 volts. A 7.4 volt pack needs its own charger and a converter, and pulling the speaker's power through the tiny Nano would make it hot. A power bank already has all of that inside.

## Three builds to learn from

- [ArTDsL's prop](https://github.com/ArTDsL/CSPROPBOMB) (from the sheet). An Uno, a keypad, a screen, a buzzer and an LED, with code under the MIT license. The closest match, and a good base to add sound to.
- [Counter Strike C4 Prop](https://www.instructables.com/Counter-Strike-C4-Prop-1/) by aidanq (from the sheet). Cardboard, an old keypad and a 555 timer chip, with no Arduino at all.
- [Richard Moore's video series](https://youtu.be/67wqRzfRMnE) (from the sheet). Part 1 of 4.

## Build it

1. **Start on screen.** [Wokwi](https://docs.wokwi.com/getting-started/supported-hardware) can simulate the Nano, a keypad, the LCD, the buzzer and the LED. It has no DFPlayer, so sound waits for real parts.
2. **Screen and keypad first.** Show a star for every key. The I2C screen needs only two wires for data, A4 and A5, which leaves room for the keypad's seven.
3. **Add the four moods.** Get the whole game working with nothing but text.
4. **Add the beep and the LED.** Make the gap shorter as the time runs down.
5. **Add the sound.** Use a card formatted as FAT32, and record your own voice for the messages. It's funnier, and the game's own sounds belong to its makers.
6. **Give it a silly case.** Bright colors, a sheep, the words GAME PROP in big letters.

## Features

The sheet lists none yet. Ideas added:

- [ ] A new code every round, hidden somewhere in the house
- [ ] Two players: one hides it, one looks for it by the beep
- [ ] Kitchen mode: the same box, set to 9 minutes, for eggs

## What you learn

- What a state machine is, and why it saves you
- How a screen with 32 characters gets by on two data wires
- How to add one part at a time and still know what broke

## Careful with

- **Being mistaken for the real thing.** This is the serious one. Someone who doesn't know the game sees a box with wires, a keypad and a countdown. Keep it at home, tell the people who live there, and never take it to a school, a street, a bus or an event. In airports, [replicas of explosives are banned from every bag](https://www.tsa.gov/travel/security-screening/whatcanibring/items/toy-guns-and-weapons) (that's the US rule).
- **The LED resistor.** ArTDsL's parts list says 20 Ω. With 5 volts that lets far too much current through an Arduino pin, so use 220 Ω.
- **Noise from the DFPlayer.** Its maker suggests [a 1 kΩ resistor](https://wiki.dfrobot.com/dfr0299) between the Arduino and the player's RX pin. Don't pull the card out while it's on.
- **Sleepy power banks.** Some switch off when a project draws very little. If yours does, try another one before you blame the code.

## Sources

**Builds that inspired it:** [CSPROPBOMB](https://github.com/ArTDsL/CSPROPBOMB), [Counter Strike C4 Prop](https://www.instructables.com/Counter-Strike-C4-Prop-1/) and [Make a CSGO C4 prop](https://youtu.be/67wqRzfRMnE), all from the sheet.

**Parts and safety:** [DFPlayer Mini, DFRobot](https://wiki.dfrobot.com/dfr0299), [TSA on toy weapons and replicas](https://www.tsa.gov/travel/security-screening/whatcanibring/items/toy-guns-and-weapons).

**The game:** [Bomb Defusal, Counter-Strike Wiki](https://counterstrike.fandom.com/wiki/Bomb_Defusal).

## Build log

Nothing yet.

*Drafted with AI from the project sheet and the sources above. Links checked on December 25, 2026.*
