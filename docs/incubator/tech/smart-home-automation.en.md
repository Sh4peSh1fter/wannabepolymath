---
title: Smart Home Automation
description: Goals and plans for automating the home with local-first smart-home controls.
tags:
  - topic:home-automation
  - topic:electronics
  - type:how-to
  - status:budding
---

# Smart home

> smart home

From the project sheet · **Level** 1 of 3 · **State** started, not finished

A home that does the small things by itself, without asking a company's computer for permission. The plan comes first, as I wrote it. After it: what has changed since, and an order to build it in.

## Project Goals

1.  Automate daily routines to enhance comfort, efficiency, and wellbeing.
2.  Maintain full local control where possible for privacy and reliability.
3.  Integrate sensors, automation, and interface seamlessly with minimal latency.
4.  Ensure compatibility between all devices and software for scalable upgrades.

## Target Automations

1.  Living Room Motion → Kitchen Light Automation
    Description: Detect motion in the living room and trigger the kitchen light to turn on.
    Use case: Entering home or walking around at night without manual switches.

2.  Kitchen Microphone Assistant
    Description: A microphone installed in the kitchen connects to a local server running an LLM or offline assistant to answer questions, read recipes, or control other devices via voice.
    Use case: Cooking while asking for timers, recipes, or status of other smart devices without cloud dependency.

3.  Front Door Face Recognition
    Description: Camera at the entrance recognizing known faces to log entries or unlock the door (if security review passes).
    Use case: Knowing who is at the door instantly and unlocking for trusted people without a key.

4.  Central Touch Display
    Description: Wall-mounted touch screen to manage all smart home functions.
    Use case: Quick overview and control of lights, sensors, cameras, alarms, and custom scripts.

5.  Bedroom Environment Sensing
    Description: Sensors for temperature, humidity, CO2, and possibly air quality in the bedroom.
    Use case: Monitoring sleep environment and automating climate controls or alerts.

6.  Automated Window Opener
    Description: A smart clicker or motorized actuator to press the existing window switch when your alarm goes off.
    Use case: Airing out the room automatically for fresh air upon waking.

7.  Sunrise Mimicking Smart Lights
    Description: Bedroom lights that gradually turn on with warm tones simulating sunrise when the alarm goes off.  
    Use case: Gentle wake up aligned with circadian rhythms.

## Required Devices and Compatibility Plan

| Automation # | Device(s)                                   | Example Products                                                                                                   | Compatibility Notes                                                                                       |
| ------------ | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| 1            | Motion Sensor                               | Aqara Motion Sensor P1, Philips Hue Motion Sensor                                                                  | Ensure Zigbee compatibility with main hub                                                                 |
| 1            | Smart Light Switch or Smart Bulb in Kitchen | Shelly 1 relay (switch control), Philips Hue bulbs                                                                 | If using Hue, require Hue bridge or Zigbee hub                                                            |
| 2            | Far-field Microphone                        | ReSpeaker Mic Array v2.0, Seeed USB Mic Array                                                                      | Connects to local server (Raspberry Pi or Intel NUC running Mycroft, Home Assistant Assist, or local LLM) |
| 3            | Smart Camera with Face Recognition          | Hikvision with NVR face recognition, Reolink cameras integrated with Frigate + Home Assistant                      | Requires NVR or server for face model processing                                                          |
| 4            | Touch Display                               | Wall-mounted Android tablet, Home Assistant Dashboard on Fire HD, or dedicated Home Assistant Yellow + touchscreen | Must connect via WiFi and remain powered continuously                                                     |
| 5            | Temperature/Humidity/CO2 Sensors            | Aqara TVOC sensor, Shelly H\&T, Netatmo Indoor Air Quality Monitor                                                 | Ensure integration with Home Assistant or main hub                                                        |
| 6            | Smart Clicker or Motor                      | SwitchBot Bot                                                                                                      | Can be automated via Bluetooth or SwitchBot Hub Mini integrated to Home Assistant                         |
| 7            | Smart Lights with Sunrise Mode              | Philips Hue, Yeelight, or IKEA Tradfri                                                                             | Must support gradual brightness changes via automation scheduler                                          |

## Core Hub/Server Design

 -  Central Hub: Home Assistant (running on Raspberry Pi 4, Intel NUC, or Home Assistant Yellow).
 -  Protocol: Zigbee (via Conbee II stick or SkyConnect) + WiFi + optional Z-Wave if needed later.
 -  Voice/LLM Server: Intel NUC or powerful Raspberry Pi 5 with local LLM container or Mycroft.

## What has changed since the plan

Added in December 2026.

| In the plan | What's new |
| --- | --- |
| SkyConnect stick | It was [renamed Connect ZBT-1](https://www.home-assistant.io/blog/2024/06/13/zbt1-annoucement/), and the one sold now is the [ZBT-2](https://www.home-assistant.io/connect/zbt-2). One stick speaks Zigbee or Thread, not both at once |
| Home Assistant Yellow | [No longer made](https://www.home-assistant.io/blog/2025/10/15/yellow-end-of-life/) since October 2025. It still gets updates. The ready-made box they suggest now is the Home Assistant Green |
| Raspberry Pi 4 | Still fine. [A Pi 4 or 5 with 2 GB of memory](https://www.home-assistant.io/installation/dedicated/) is enough |
| Mycroft | [Development stopped in early 2023](https://en.wikipedia.org/wiki/Mycroft_(software)), and OpenVoiceOS carries it on. Home Assistant now has [its own voice assistant that works offline](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) |

**About voice in Hebrew:** the light option, Speech-to-Phrase, runs well on a Pi but [doesn't list Hebrew](https://github.com/OHF-Voice/speech-to-phrase). The heavier one, Whisper, takes about 8 seconds on a Pi 4 and under one on an Intel NUC. There are [free Hebrew models for Whisper from ivrit.ai](https://huggingface.co/ivrit-ai), and they are large, so the NUC in the plan is the right idea. How to plug them into Home Assistant is still to be checked.

## Build it

The plan has seven automations. This order starts with what's easy to undo and leaves the front door for last.

1. **The hub.** Install Home Assistant, add the Zigbee stick, and connect one lamp.
2. **Living room motion, kitchen light (1).** One sensor, one lamp, one rule. Live with it for a week.
3. **Sunrise lights (7).** There's a [ready-made recipe for it](https://community.home-assistant.io/t/wake-up-light-alarm-with-sunrise-effect/255193/440). It needs a lamp that can change both brightness and warmth.
4. **Bedroom sensors (5).** Just collect numbers for two weeks before you automate anything with them.
5. **Window opener (6).** The bedroom's CO2 numbers from step 4 will tell you if it helps.
6. **Touch display (4).** By now you know which buttons you really use.
7. **Kitchen microphone (2).** The slowest one to get right.
8. **Front door (3).** Start with "someone is at the door", and leave unlocking out.

**Try it:** the kitchen light goes off while you stand still and stir a pot. The motion sensor works fine. What happened?

??? question "Check your answer"
    A motion sensor sees movement, not people. Either wait longer before switching off, or use a [presence sensor](../../bazaar/home_automation/sensors/presence-sensors-mmwave.en.md) that notices someone standing still.

The Bazaar has pages for choosing the parts: [hubs](../../bazaar/home_automation/control_interfaces/hubs-and-controllers.en.md), [motion and contact sensors](../../bazaar/home_automation/sensors/sensors-motion-contact.en.md), [bulbs](../../bazaar/home_automation/lighting/smart-bulbs.en.md) and [touch displays](../../bazaar/home_automation/control_interfaces/touch-displays.en.md).

## Features

The sheet lists none, because the plan above already does. Ideas added:

- [ ] One big "everything off" button by the front door
- [ ] A paper list on the fridge of what does what, for guests
- [ ] A test day: unplug the internet and see what still works

## What you learn

- What "local" means, and how to check it by pulling out one cable
- Why every automation needs an ordinary switch next to it
- How to change one thing at a time

## Careful with

- **Wires in the wall.** The Shelly relay in the plan goes behind a light switch, on mains power. Shelly's guide for one of its relays says it must be installed [by a qualified electrician](https://www.farnell.com/datasheets/4546183.pdf). A smart bulb does the same job without opening the wall.
- **Updates.** The hub can see and move everything, so keep it fresh. In December 2026 Home Assistant fixed a [critical security hole](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/). Anything older than 2026.12.2 should be updated.
- **The front door.** Recognizing a face is fine for a greeting. For opening a lock it isn't, because a good photo can sometimes pass. Keep the key.
- **Microphones and cameras.** Tell the people who live there and the ones who visit. Pick a microphone with a real off switch.

## Sources

**From the plan:** [I just finished integrating ChatGPT into a Billy Bass, on Reddit](https://www.reddit.com/r/RASPBERRY_PI_PROJECTS/comments/18nu3kk/i_just_finished_integrating_chat_gpt_into_a_billy/)

**Added:** [Home Assistant, ways to install](https://www.home-assistant.io/installation/), [local voice assistant](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/), [Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2), [end of the Yellow](https://www.home-assistant.io/blog/2025/10/15/yellow-end-of-life/), [security update, December 2026](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/), [ivrit.ai](https://huggingface.co/ivrit-ai).

## Build log

Started. What already works goes here.

*The goals, automations, devices and hub design were here first and are unchanged. The rest was drafted with AI from the sources above. Links checked on December 25, 2026.*
