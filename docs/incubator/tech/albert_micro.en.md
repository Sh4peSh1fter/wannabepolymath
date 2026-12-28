---
title: "Albert Micro"
description: "A robot dog that fits in a pocket: four legs, a tiny screen for eyes, and it does push-ups."
tags:
  - topic:electronics
  - topic:robotics
  - type:how-to
  - status:seedling
---

# Albert Micro

> tiny robot companion

Added on December 28, 2026, not from the project sheet · **Level** 2 of 3 · **State** started, not finished

A little robot dog for the desk. It walks, dances, does push-ups with angry eyes, and when you ask, it sits down and shows the time and the weather.

It's designed by [Thinking Things](https://www.youtube.com/@ThinkingThings-q4p), who shrank a bigger robot called Albert until it fit in a pocket. I'm following [the video](https://www.youtube.com/watch?v=wfRH5ZKH8sY) and [the files](https://github.com/thinking0things/AlbertMicro).

## Which board?

Mine is an **ESP32-S3**, the board the files page names. The video uses an **ESP32-C3**, picked because it's tiny. The guide puts the legs on pins 0, 1, 2 and 3, and that suits only the C3:

| | ESP32-C3, in the video | ESP32-S3, mine |
| --- | --- | --- |
| Legs on pins 0 to 3 | Fine as they are | Pin 0 is a problem |
| Why | [The servo library](https://github.com/madhephaestus/ESP32Servo/blob/master/src/ESP32PWM.h) allows all four | The library refuses pin 0, so the front left leg never moves |
| When it starts up | [Pin 9 must not be held low](https://docs.espressif.com/projects/esptool/en/latest/esp32c3/advanced-topics/boot-mode-selection.html). The screen is on it | [Pin 0 must not be held low](https://docs.espressif.com/projects/esptool/en/latest/esp32s3/advanced-topics/boot-mode-selection.html), or the board waits for new code instead of starting |

So on the S3 the front left leg moves to pin 4, and one line in the code changes with it:

```cpp
const int SERVO_PINS[NUM_SERVOS] = {4, 1, 2, 3};
```

The other three legs and the screen stay where the guide puts them. With a C3, change nothing.

One more thing to check: the body was drawn around the tiny C3. Some S3 boards are much longer, so measure yours against the 3D model before printing.

## How it works

Each leg is one small motor, a **servo**, that turns to the angle you ask for. There are no knees. To walk, the code swings every leg back and forth like a pendulum, and starts the back legs a quarter of a swing after the front ones. That small delay is what turns wiggling into walking.

The left and right motors sit facing opposite ways, like your two hands. So the same number sends a left leg forward and a right leg back.

The eyes come from a library called [RoboEyes](https://github.com/FluxGarage/RoboEyes). It blinks, looks around and changes mood by itself, while the code thinks about the legs.

**Try it:** in the code, `FREQUENCY` is 0.005 for each millisecond, and one full swing is 6.28 (that's 2π). How long does one step take?

??? question "Check your answer"
    6.28 ÷ 0.005 = 1,256 milliseconds, so about a second and a quarter. Make `FREQUENCY` 0.01 and the legs go twice as fast. Whether it still walks is another question, and a good one to test.

## Parts

| Part | How many | What it does | From |
| --- | --- | --- | --- |
| ESP32-S3 board | 1 | The brain, with Wi-Fi and Bluetooth. The video has an ESP32-C3 here | Guide |
| SG90 micro servo | 4 | One for each leg | Guide |
| SH1106 screen, 128×64, I2C | 1 | The face. The SSD1306 looks the same but needs a different library | Guide |
| Small USB-C power bank | 1 | Its battery and charging board power the robot | Video |
| Thin LiPo battery | 1 | The video swaps it in, because the first one didn't fit | Video |
| 3D printed base, shell and 4 legs | 1 set | All in one file. The shell is about 5.5 by 7 cm, and 3 cm high | Guide |
| Bench power supply, 5 V | 1 | For testing, before there's a battery inside | Added |

### Wiring

| From | To |
| --- | --- |
| Screen SDA | Pin 8 |
| Screen SCL | Pin 9 |
| Screen VCC and GND | 3V3 and GND |
| Front left leg, signal | Pin 4 (the guide says 0, for a C3) |
| Front right leg, signal | Pin 1 |
| Back left leg, signal | Pin 2 |
| Back right leg, signal | Pin 3 |
| All legs, power | 5 V from the battery side, not from the board's 3V3 |
| All grounds | Together. One missing ground makes everything act strange |

## Builds to learn from

- **[Albert Micro](https://github.com/thinking0things/AlbertMicro)**, the one I'm building. One code file, short enough to read in an evening. The video promises a wiring diagram, a parts list and assembly steps, and I couldn't find those in the files.
- **[Sesame](https://github.com/dorianborian/sesame-robot)**, a bigger cousin with two motors in each leg, a full parts list and build guides. Good for seeing what knees add.

## Build it

1. **Get the eyes working.** Only the board and the screen. It's the smallest version that already has a personality.
2. **Set up Arduino.** Install the ESP32 boards and the five libraries from [the guide](https://github.com/thinking0things/AlbertMicro#software-setup). Choose your S3 board, and put the front left leg on pin 4 in the code (above). Turn on **USB CDC On Boot** in the Tools menu, or the code [won't compile](https://github.com/espressif/arduino-esp32/issues/9172). If Arduino says the sketch is too big, choose **Huge APP** under Partition Scheme.
    - Some S3 boards have [two USB ports](https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32s3/esp32-s3-devkitc-1/user_guide_v1.1.html). With that setting on, the robot talks through the one marked USB, not the one marked UART.
3. **Add one leg, then four, still on the table.** Send `UP` from the Serial Monitor. Every motor turns to the middle. Put the legs on now, pointing straight down, and they'll all agree on what "standing" means.
4. **Print and assemble.** The video says it clicks together, with no screws in the main body.
5. **Send `WALK`.** If it goes backwards or sideways, swap two leg plugs.
6. **Talk to it by phone.** Any Bluetooth serial app works, like nRF Connect. The robot calls itself `AlbertMini`, so don't look for Albert Micro.
7. **Fix the clock and the weather** (below), and only then add the battery and close the shell.

No parts yet? [Wokwi](https://docs.wokwi.com/guides/esp32) can simulate an S3, servos and Wi-Fi. It has no Bluetooth, and [its parts list](https://docs.wokwi.com/getting-started/supported-hardware) has the SSD1306 screen but not the SH1106.

### Moving it from Rome to Israel

The guide's clock and weather are set for Italy. For the weather, change the city:

```cpp
#define WEATHER_CITY      "Jerusalem,IL"
```

A name with a space needs `%20` in the middle, like `Tel%20Aviv,IL`, because the code puts it straight into a web address.

For the clock, find the line in `connectWiFi()` that starts with `configTime` and put this in its place:

```cpp
configTzTime("IST-2IDT,M3.4.4/26,M10.5.0", NTP_SERVER);
```

That's Israel's time with Israel's dates for summer time. Changing only the number of hours isn't enough: the board would then use the American dates, and be an hour off for about two weeks in March and one in autumn.

### What you can tell it

| Command | What it does |
| --- | --- |
| `WALK`, `BACK` | Walk forward or backward |
| `LEFT`, `RIGHT` | Turn while walking |
| `SL`, `SR` | Spin on the spot |
| `UP`, `DOWN`, `STOP` | Stand, lie down, stop |
| `REST` | Lie down with sleepy eyes. It starts like this |
| `INFO` | Sit and show the time, the weather and a YouTube counter |
| `PUSHUPS`, `SWING`, `GALLOP` | Show off |

If `LEFT` and `RIGHT` don't really turn, it may not be your wiring. The code gives more power to motors 2 and 3 and calls them the right side, but the wiring list calls them the back legs. Try these numbers for `MODE_WALK_LEFT`, and swap them for right:

```cpp
{ 0.3f, 1.5f, 0.3f, 1.5f }
```

I worked that out by reading the code. It hasn't been tried on a robot yet.

## Features

From the guide:

- [ ] Walks, turns and spins
- [ ] Eyes with moods
- [ ] Tricks
- [ ] Clock and weather screen
- [ ] Phone control

Ideas added:

- [ ] Show something of mine where the YouTube counter is
- [ ] Do push-ups when the [LED hourglass](./led_hourglass.en.md) says it's time for a break
- [ ] Make up a trick. A pose is only four numbers

## What you learn

- How four simple swings, a little out of step, become walking
- Why the exact pin matters, and how to check before you solder
- How a few pixels and good timing make a thing feel alive

## Careful with

- **The battery.** This is the risky part. The video opens a power bank and swaps its battery for a thinner one. [Adafruit's guide](https://learn.adafruit.com/li-ion-and-lipoly-batteries) says never to puncture or take apart a battery, and not to charge one faster than about 1C: a 400 mAh battery shouldn't get more than 400 mA. A power bank's board can push more than that, so check it first. The safer way is a LiPo with its own protection board and a charger made for its size.
- **Two power sources.** Espressif says of [its own S3 board](https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32s3/esp32-s3-devkitc-1/user_guide_v1.1.html) that you should power it by USB or by the 5 V pin, never both. Unplug the battery before you connect the computer.
- **Hungry motors.** If the board restarts when the legs move, the voltage is dropping. Give the servos their own 5 V.
- **Passwords in the code.** The Wi-Fi password and the keys for weather and YouTube sit in the file. Don't upload that file to GitHub.
- **Who made it.** The video says to copy and remix it, but the files have no license. So I link to them here instead of copying them.

## Sources

**What I'm following:** [the video](https://www.youtube.com/watch?v=wfRH5ZKH8sY) (4.5 minutes, June 2026) and [the files](https://github.com/thinking0things/AlbertMicro), both by Thinking Things.

**To build from, added:** [ESP32Servo](https://github.com/madhephaestus/ESP32Servo), [RoboEyes](https://github.com/FluxGarage/RoboEyes) (GPL-3.0), [Sesame](https://github.com/dorianborian/sesame-robot) (Apache 2.0).

**To check, added:** Espressif on starting up the [S3](https://docs.espressif.com/projects/esptool/en/latest/esp32s3/advanced-topics/boot-mode-selection.html) and the [C3](https://docs.espressif.com/projects/esptool/en/latest/esp32c3/advanced-topics/boot-mode-selection.html), [Adafruit on LiPo batteries](https://learn.adafruit.com/li-ion-and-lipoly-batteries), [time zones for small boards](https://github.com/nayarsystems/posix_tz_db).

## Build log

Started, with an ESP32-S3. What's already done goes here.

*Drafted with AI from the video's transcript, the robot's code and the sources above. The code was read, not run. Links checked on December 28, 2026.*
