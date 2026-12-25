---
title: "Wi-Fi People Detection"
description: "A small board that notices movement in a room, and maybe behind a wall, from the Wi-Fi signal alone."
tags:
  - topic:electronics
  - topic:home-automation
  - type:how-to
  - status:seedling
---

# Wi-Fi people detection

> detect people through walls using wifi

From the project sheet · **Level** not set there; 2 for one room and 3 for through a wall seems fair · **State** an idea, nobody has built it here yet

Wi-Fi bounces off people. When someone walks through a room, the signal between the router and a small board changes a little, and the board can notice. That is enough to know that something moved, sometimes even behind a wall. It isn't a picture, and it can't tell you who it was.

## What is really possible

| Approach | What it can tell you | What it needs | Where it stops |
| --- | --- | --- | --- |
| [ESPectre](https://esphome.io/components/espectre/), part of ESPHome since October 2026 | Something is moving, or not | One ESP32 board per room, and your router | Someone sitting still looks like nobody. It doesn't count people |
| [Espressif's own example](https://github.com/espressif/esp-csi/blob/master/examples/esp-radar/console_test/README.md) | Empty, someone moving, or someone still | Two ESP32 boards, or one and a router | The room must be empty while it learns. It gives no accuracy or range figures |
| [Wi-Vi](https://www.mit.edu/~fadel/papers/wivi-paper.pdf), MIT, 2013 | How many people are moving, from 0 to 3 | Three lab radios | Only movement, and not through reinforced concrete |
| [DensePose From WiFi](https://arxiv.org/abs/2301.00250), 2022 | The pose of several bodies | A trained neural network | A research paper, not something you can buy |

The headlines are about the last row. A first build at home is the first row, and it is still a little bit magic.

## How it works

Wi-Fi sends its signal on many narrow channels at once. For each packet, the receiver can see how every one of them arrived: how strong, and how delayed. This is called **channel state information**, or CSI.

In a still room those numbers stay almost the same. A moving body changes the paths the waves take, and the numbers start to wobble. The board watches the wobble.

Wi-Fi sensing is now official enough to have [its own standard, IEEE 802.11bf-2025](https://webstore.ansi.org/standards/ieee/ieee80211bf2025).

## Which walls

The MIT team's lab radios saw movement behind a 6 inch hollow wall, a solid wood door and 8 inch concrete. They wrote that reinforced concrete would stop it.

That matters in Israel. The walls of a mamad are reinforced concrete, so expect little or nothing through them. For one small ESP32 behind an ordinary wall, I found no measured range. Finding out is the fun part of this project.

## Parts

| Part | How many | What it does | From |
| --- | --- | --- | --- |
| ESP32 board | 1 to start, 2 for step 5 | Listens to the Wi-Fi | Added |
| Your home router | 1 | Sends the signal | Added |
| USB charger and cable | 1 per board | Power | Added |
| Home Assistant | 1 | Shows the result and turns on a light. Comes with the [smart home](./smart-home-automation.en.md) project | Added |

Everything here is added, because the sheet has only the name. If you're buying a new board, [Espressif ranks](https://docs.espressif.com/projects/esp-techpedia/en/latest/esp-friends/solution-introduction/esp-csi/esp-csi-solution.html) the ESP32-C5 first for this, then the C6, then the C3 and S3, then the original ESP32. An ESP32 you already own is fine for a first try.

## Build it

1. **Pick one room.** Put the board [3 to 8 meters from the router](https://learn.adafruit.com/espectre-human-detector-for-feather/overview). A signal between -40 and -70 dBm works well.
2. **Install ESPHome with the ESPectre component.** Leave the room still while it starts up, because that is when it learns what quiet looks like.
3. **Test it honestly.** For two evenings, write down when somebody really walked by. Compare your notes with its log, and count what it missed and what it made up.
4. **Now put a wall in the way.** Move the board, keep everything else the same, and count again. This is the real experiment.
5. **Try the two-board version.** Load Espressif's example, leave the room while it calibrates, and see if it notices someone sitting still.
6. **Let it do something.** Turn on a hallway light through Home Assistant.

**Try it:** you sit and read for half an hour, and the light goes off. What would you add?

??? question "Check your answer"
    A sensor that notices stillness. ESPectre only sees movement. The page on [mmWave presence sensors](../../bazaar/home_automation/sensors/presence-sensors-mmwave.en.md) covers those.

## Features

The sheet lists none yet. Ideas added:

- [ ] One board per room, and a small map of where something moved last
- [ ] A quiet mode that keeps no history at all
- [ ] A chart of misses and false alarms for each kind of wall

## What you learn

- What a radio wave does when it meets a person, a door or concrete
- How to test a sensor fairly, with notes and not with hope
- Why "someone is here" and "something moved" are two different questions

## Careful with

- **Other people's privacy.** Movement alone can show when people sleep and when nobody is home. [ESPectre's own page](https://github.com/francescopace/espectre) says to tell the people affected. Keep this to your own home, tell everyone who lives there and anyone who stays over, and don't aim it at a neighbor.
- **The law.** Israel's [Privacy Protection Law](https://www.hilan.co.il/%D7%9E%D7%A8%D7%9B%D7%96-%D7%99%D7%93%D7%A2/%D7%97%D7%A7%D7%99%D7%A7%D7%94/%D7%93%D7%99%D7%A0%D7%99-%D7%9E%D7%97%D7%A9%D7%91%D7%99%D7%9D-%D7%95%D7%9E%D7%99%D7%93%D7%A2/%D7%97%D7%95%D7%A7-%D7%94%D7%92%D7%A0%D7%AA-%D7%94%D7%A4%D7%A8%D7%98%D7%99%D7%95%D7%AA/) opens by saying that nobody may invade another person's privacy without their consent. Following someone in a way that may harass them is on its list.
- **Trusting it too much.** It is a toy that sometimes gets it wrong, and not a burglar alarm or a fall detector.
- **Old software.** ESPHome's own dashboard needed a [critical security update](https://esphome.io/blog/2026/12/11/critical-security-update-in-esphome-2026-11-3/) in December 2026. Start with 2026.11.3 or newer.

## Sources

**From the sheet:** none, only the name.

**To build from:** [ESPectre in ESPHome](https://esphome.io/components/espectre/), [ESPectre](https://github.com/francescopace/espectre) (GPL-3.0), [Adafruit's guide](https://learn.adafruit.com/espectre-human-detector-for-feather/overview), [Espressif's example](https://github.com/espressif/esp-csi/blob/master/examples/esp-radar/console_test/README.md), [Hackaday's short introduction](https://hackaday.com/2026/01/28/make-your-own-esp32-based-person-sensor-no-special-hardware-needed).

**To understand it:** [See Through Walls with Wi-Fi](https://www.mit.edu/~fadel/papers/wivi-paper.pdf), Adib and Katabi, 2013. [DensePose From WiFi](https://arxiv.org/abs/2301.00250), Geng, Huang and De la Torre, 2022.

## Build log

Nothing yet.

*Drafted with AI from the project sheet and the sources above. Links checked on December 25, 2026.*
