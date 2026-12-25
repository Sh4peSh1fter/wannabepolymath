---
title: "LED Hourglass"
description: "An hourglass whose sand is made of light, with a dial that turns it into a work timer."
tags:
  - topic:electronics
  - topic:diy
  - type:how-to
  - status:seedling
---

# LED hourglass

> led hourglass (adjustable pomedoro)

From the project sheet · **Level** 1 of 3 · **State** an idea, nobody has built it here yet

An hourglass where the sand is made of light. Turn it over and sixty dots fall, one at a time, from the top screen to the bottom one. A dial sets how long that takes, so it can time a work session.

## How it works

Two small LED screens are the two bulbs of the glass. A motion sensor feels which end is up, and the Arduino moves the dots down from there.

The [code most of these builds share](https://gist.github.com/EDISON-SCIENCE-CORNER/9a33d6693f959a75e11d310e047d1148) uses a neat trick. There are always 60 grains, so if you set it to 25 minutes, a grain falls every 25 seconds. For a 5 minute break, one falls every 5 seconds.

**Try it:** you want a 50 minute session. How often does a grain fall?

??? question "Check your answer"
    Every 50 seconds. Sixty grains times 50 seconds is 3,000 seconds, which is 50 minutes.

## Parts

| Part | How many | What it does | From |
| --- | --- | --- | --- |
| Arduino Nano | 1 | Runs the code | Sheet |
| MAX7219 8x8 LED matrix | 2 to start | The sand. The sheet says 4, and both builds below use a pair | Sheet, changed |
| MPU6050 motion sensor | 1 | Feels which end is up | Sheet |
| Rotary encoder with a push button | 1 | The dial that sets the minutes | Sheet |
| Buzzer | 1 | Sounds when the sand runs out | Sheet |
| Lithium battery, with a charger and 5 V booster module | 1 of each | Only for a cordless version | Added |
| 3D printed case | 1 | Holds the two screens and hides the wires | Added |

If you buy four screens, check that they come as separate pieces. They are often sold as [one strip of four](https://docs.wokwi.com/parts/wokwi-max7219-matrix), and a strip can't make an hourglass.

## Two builds to learn from

- [Edison Science Corner's LED hourglass](https://projecthub.arduino.cc/edison-science-corner/led-hourglass-using-arduino-41789d) (from the sheet). Two screens, a Nano and a different sensor, the ADXL335. It has the wiring, and [printable case files](https://github.com/EDISON-SCIENCE-CORNER/LED-HOUR-GLASS).
- [Circuit Digest's hourglass](https://circuitdigest.com/microcontroller-projects/making-arduino-based-hourglass-using-led-matrix-displays) (added). The same idea with the MPU6050, the sensor in the sheet, so it is the closer match.

There is a pleasant surprise in the code of both: it already reads a dial on pins 2, 3 and 7 and a buzzer on pin 14, though neither parts list mentions them. The Pomodoro dial is mostly wiring, not programming.

## Build it

1. **Try it on screen first.** [Wokwi](https://docs.wokwi.com/getting-started/supported-hardware) can simulate the Nano, the LED matrix, the MPU6050, the dial and the buzzer.
2. **Wire the two screens** on a breadboard, powered over USB. Data goes to pin 5, clock to pin 4 and select to pin 6. The first screen's DOUT feeds the second screen's DIN.
3. **Load the code and add the sensor.** Tip the board over. The grains should turn around and fall the other way.
4. **Add the dial and the buzzer.** A press moves between running, setting minutes and setting hours. The dial goes up to 64.
5. **Use it for a week on USB.** Change what annoys you while it is still easy to change.
6. **Then give it a battery and a case.**

## Features

From the sheet:

- [ ] Add a rotary encoder dial to set exactly how many minutes you want for a Pomodoro timer.

Ideas added:

- [ ] Turn it over for a break: one end is 25 minutes, the other is 5.
- [ ] Remember the last setting. The shared code forgets it when the power goes off.
- [ ] Use the spare two screens to show the minutes left.

## What you learn

- **What a level shifter is.** The screen's chip only counts a signal as "on" [above 3.5 volts](https://www.analog.com/media/en/knowledge-bundles/max7219-max7221.md). A Nano sends 5 volts, so it just works. Swap in an ESP32, which sends 3.3, and you need a [level shifter](https://learn.sparkfun.com/tutorials/bi-directional-logic-level-converter-hookup-guide/all) in between.
- **How a boost module works.** The battery gives about 3.7 volts and the Nano wants 5. The module stores energy in a coil, then [releases it at a higher voltage](https://www.allaboutcircuits.com/technical-articles/understanding-the-operation-of-a-boost-converter/).

Both were on the sheet's list of things to learn.

## Careful with

- **The battery.** Buy a protected pack, and stay away from [loose 18650 cells](https://www.cpsc.gov/ko/node/48082). They can short and catch fire.
- **Sensor voltage.** The first build links a [sensor rated for 3.6 volts at most](https://www.sparkfun.com/sparkfun-triple-axis-accelerometer-breakout-adxl335.html), but its wiring gives it 5. Read the label on your own board before you connect it.
- **Brightness.** One screen with everything lit at full power can draw about 330 mA. Sixty dots at low brightness need far less.
- **Copying the code.** I found no license on the [original code](https://github.com/fbrnc/Arduino_Hourglass), which its owner archived in October 2026. Link to it and don't paste it here.

## Sources

**Builds that inspired it:** [LED Hourglass Using Arduino](https://projecthub.arduino.cc/edison-science-corner/led-hourglass-using-arduino-41789d) and [its video](https://youtu.be/23EBLhm-rG8), both from the sheet. [Circuit Digest's version](https://circuitdigest.com/microcontroller-projects/making-arduino-based-hourglass-using-led-matrix-displays), added.

**Parts and safety:** [MAX7219 datasheet](https://www.analog.com/media/en/knowledge-bundles/max7219-max7221.md), [SparkFun ADXL335](https://www.sparkfun.com/sparkfun-triple-axis-accelerometer-breakout-adxl335.html), [CPSC on loose cells](https://www.cpsc.gov/ko/node/48082).

**Search words from the sheet:** Matrix LED sand hourglass Arduino.

## Build log

Nothing yet.

*Drafted with AI from the project sheet and the sources above. Links checked on December 25, 2026.*
