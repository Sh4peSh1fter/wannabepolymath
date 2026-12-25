---
title: "Ultrasonic Radar"
description: "A small sensor that sweeps from side to side, measures distance with sound and draws a radar screen on your computer."
tags:
  - topic:electronics
  - topic:diy
  - type:how-to
  - status:seedling
---

# Ultrasonic radar

> Ultrasonic Radar

From the project sheet · **Level** 1 of 3 · **State** an idea, nobody has built it here yet

A sensor on a little motor turns from side to side and shouts in a voice too high to hear. When the echo comes back, it knows how far away things are, and your computer draws them on a green radar screen. It's the closest thing to a submarine movie you can make in an evening.

Strictly speaking it's sonar, because it uses sound. A real radar uses radio waves.

## How it works

The sensor sends a short click and times the echo. Sound needs about 29 microseconds for each centimeter, and the click has to go there and back. So the code [divides the time by 58.2](https://projecthub.arduino.cc/diegogalvan_1294/building-an-ultrasonic-radar-using-arduino-and-processing-59053e) and gets centimeters.

The Arduino turns the motor one degree, measures, and sends two numbers over the USB cable: the angle and the distance. A free program called Processing reads them and draws the picture.

**Try it:** the echo comes back after 1,164 microseconds. How far away is the thing?

??? question "Check your answer"
    20 centimeters. 1,164 divided by 58.2 is 20.

The sensor doesn't see a thin line. It listens in [a cone of about 15 degrees](https://www.sparkfun.com/products/15569), which is roughly 26 cm wide at a distance of one meter. That's why a pencil looks fat on the screen.

## Parts

| Part | How many | What it does | From |
| --- | --- | --- | --- |
| Arduino Uno | 1 | Turns the motor and times the echo | Sheet |
| HC-SR04 ultrasonic sensor | 1 | The ears and the voice, from 2 cm to 4 m | Sheet |
| SG90 micro servo | 1 | Turns the sensor | Sheet |
| Breadboard | 1 | Holds the wires while you try things | Sheet |
| Jumper wires, and a 100 µF capacitor | 1 set | The capacitor keeps the motor from shaking the power | Added |
| Small bracket, printed or cardboard | 1 | Holds the sensor on the motor | Added |
| Paper arrow | 1 | Points at the closest thing | Sheet, chosen over the laser |
| A computer with Processing | 1 | The radar screen | Added |

## Two builds to learn from

| | [Diego Galvan's radar](https://projecthub.arduino.cc/diegogalvan_1294/building-an-ultrasonic-radar-using-arduino-and-processing-59053e) (from the sheet) | [How To Mechatronics](https://howtomechatronics.com/projects/arduino-radar-project/) (added) |
| --- | --- | --- |
| Turns from | 0 to 180 degrees | 15 to 165 degrees |
| Shows things up to | 20 cm | 40 cm |
| Motor, trigger, echo pins | 11, 8, 9 | 12, 10, 11 |
| Good for | Simple code to start from, GPL3+ | A longer explanation, and a gentler sweep |

Both draw only what's close, though the sensor reaches 4 meters. That limit is one line in the Processing code, so it's a good first thing to change.

## Build it

1. **Try the sensor alone.** Print the distance in the Serial Monitor and check it with a ruler at 10, 20 and 50 cm. [Wokwi](https://docs.wokwi.com/getting-started/supported-hardware) can simulate the Uno, the sensor and the motor, if you want to start with no parts.
2. **Try the motor alone.** Sweep it slowly from 15 to 165 degrees.
3. **Put the sensor on the motor.** Leave the wires a loose loop so they don't pull.
4. **Close the Serial Monitor, then open Processing.** [Only one program can use the USB port at a time](https://itp.nyu.edu/physcomp/labs/serial-output-from-an-arduino/). Change the port name in the code to yours.
5. **Test what it can't see.** Try a book, a cushion, and a book held at an angle. Write down which ones vanish, and guess why before you look it up.
6. **Add the arrow.** Remember the closest thing during the sweep, turn back to that angle, and wait two seconds.

## Features

From the sheet:

- [ ] Mount a laser pointer (or compass arrow) on top of the ultrasonic sensor to point at the closest detected object.

Ideas added:

- [ ] Change the range with a key press: 20 cm, 1 meter, 4 meters.
- [ ] Remember the empty desk, and show only what's new on it.
- [ ] A beep that gets faster as something comes closer, like parking a car.

## What you learn

- How to measure distance with nothing but a clock
- How two programs talk over a USB cable
- Why every sensor has things it can't see

## Careful with

- **The laser.** The thing closest to the radar is usually a person, so a laser on top would point at faces. The US FDA says to [never aim a laser pointer at anyone](https://www.fda.gov/radiation-emitting-products/alerts-and-notices/illuminating-facts-about-laser-pointers). A paper arrow does the same job.
- **Power for the motor.** A small servo can pull [200 to 500 mA while it moves](https://makeabilitylab.github.io/physcomp/advancedio/servo.html), and a USB port gives about 500 in total. If the Arduino restarts by itself, give the motor its own 5 V supply and connect the two grounds.
- **The ends of the turn.** Pushing the motor against its limit strips the small gears. Stay between 10 and 170 degrees.

## Sources

**Builds that inspired it:** [Building an Ultrasonic Radar](https://projecthub.arduino.cc/diegogalvan_1294/building-an-ultrasonic-radar-using-arduino-and-processing-59053e) and [Techie Siddh's video](https://youtu.be/mKeVKkZa_r0), both from the sheet. [How To Mechatronics' radar](https://howtomechatronics.com/projects/arduino-radar-project/), added.

**Parts and safety:** [SparkFun's HC-SR04 page](https://www.sparkfun.com/products/15569), [servo lesson, Makeability Lab](https://makeabilitylab.github.io/physcomp/advancedio/servo.html), [FDA on laser pointers](https://www.fda.gov/radiation-emitting-products/alerts-and-notices/illuminating-facts-about-laser-pointers).

**To understand it:** [Serial from Arduino to Processing, NYU](https://itp.nyu.edu/physcomp/labs/serial-output-from-an-arduino/).

**Search words from the sheet:** Arduino processing radar tutorial.

## Build log

Nothing yet.

*Drafted with AI from the project sheet and the sources above. Links checked on December 25, 2026.*
