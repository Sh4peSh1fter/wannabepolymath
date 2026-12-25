---
title: "Smart Robotic Arm"
description: "A 3D printed robot arm that copies your hand, and then learns to do the job by itself."
tags:
  - topic:electronics
  - topic:robotics
  - type:how-to
  - status:seedling
---

# Smart robotic arm

> robotic arm (lerobot so101)

From the project sheet · **Level** 3 of 3 · **State** started, not finished

Two small arms on a table. You move the first one with your hand and the second one copies you. Do the same job fifty times, let a computer study the recordings, and the second arm can try it alone.

## Models

LeRobot

SO-ARM100

The sheet names the newer arm, the **SO-101**. Its makers say it has [better wiring, is easier to assemble and uses updated motors in the arm you hold](https://github.com/TheRobotStudio/SO-ARM100). They no longer keep up the SO-100 instructions, so a new build should start with the SO-101. The videos below use the older arm, and the idea is the same.

LeRobot is the free software from Hugging Face that moves the arms, records and trains.

## How it works

The arm you hold is the **leader**, and the one that does the work is the **follower**. Each has six motors that know their own angle. Many times a second, the computer reads the leader's six angles and sends them to the follower.

While you do that, cameras film the table. Now the computer has pairs: "the table looked like this, and the hand moved like that". Learning to copy those pairs is called **imitation learning**.

**Try it:** the guide suggests [at least 50 recordings, with 10 for each place the object can be](https://huggingface.co/docs/lerobot/il_robots). How many places is that?

??? question "Check your answer"
    Five. That's also why the arm may fail when the object is in a sixth place it never saw.

## Parts

| Part | How many | What it does | From |
| --- | --- | --- | --- |
| STS3215 motors, 7.4 V, 1/345 gears | 7 | All 6 in the follower, 1 in the leader | Added |
| STS3215 motors, 1/191 gears | 2 | Leader: base and elbow | Added |
| STS3215 motors, 1/147 gears | 3 | Leader: wrist and gripper. Lighter to move by hand | Added |
| Motor control board | 2 | One for each arm | Added |
| Power supply | 2 | One for each arm | Added |
| USB-C cables | 2 | Arms to computer | Added |
| Table clamps | 4 | Keep the arms from walking away | Added |
| 3D printed parts, PLA+ | 2 arms | The arms themselves | Added |
| USB camera | 2 | One above the table, one on the wrist | Added |

The numbers come from [the makers' parts list](https://github.com/TheRobotStudio/SO-ARM100). To start smaller, build only the follower: 6 motors of the first kind and one of everything else. You can move it from the keyboard, but recording good examples is much easier with both arms.

The robotic arm's tab in the sheet holds notes for another project, the vision glasses, so they'll go on that page.

## Build it

1. **Print the gauges first.** They're small test pieces in the makers' files that check if your printer is exact enough. Then print the arms with 15% infill.
2. **[Install LeRobot](https://huggingface.co/docs/lerobot/so101)** and give each motor its number, one motor at a time. Write the number on the motor with a pen.
3. **Put one 3-pin cable in every motor before you assemble.** It's hard to reach later.
4. **Assemble the follower, then the leader,** and clamp both to the table.
5. **Calibrate.** Put every joint in the middle, then move it all the way each way. Both arms need to agree on what "straight" means.
6. **Just play.** Move the leader and pick things up with the follower for an evening. Your hand has to learn it too.
7. **Record one boring job.** One cube, one cup, cameras that don't move. If you can do the job by looking only at the camera pictures, the arm has a chance.
8. **Train and try.** It takes [several hours on a good graphics card](https://huggingface.co/docs/lerobot/il_robots), or you can use Google Colab.

## Features

The sheet lists none yet. Ideas added:

- [ ] Put the pens back in the cup
- [ ] Hold a part while I solder it
- [ ] Water the plant that the soil moisture meter complains about

## What you learn

- Why gears trade speed for strength, by feeling both in your hand
- What a robot learns from examples, and what it doesn't
- How to collect good data, which turns out to be most of the work

## Careful with

- **Two kinds of motors.** The same motor is sold for 7.4 and for 12 volts, and [they need different power supplies](https://github.com/TheRobotStudio/SO-ARM100). The leader always uses the 7.4 volt kind. If you ever mix them, label the plugs.
- **Your home in the recordings.** LeRobot [uploads each recording to your Hugging Face page by default](https://huggingface.co/docs/lerobot/il_robots). The cameras see whatever is behind the table. Add `--dataset.push_to_hub=False` to keep it on your computer.
- **Fingers.** It's small, but it doesn't know you're there. Keep a hand near the power switch, above all the first time it moves by itself.

## Sources

**Videos that inspired it:**

1. 3D-Printable Open-Source Robotic Arm with AI
    - <https://youtu.be/n32OmyoQkfs?si=BgElCKoQUW8OuibF>
2. How I Made A Deep Learning Robot
    - <https://youtu.be/ZIXHwzermOw?si=4ReLBNj_cMjoUdAq>
3. Running AI robotics experiments at home with LeRobot and SO-ARM100
    - <https://youtu.be/DeBLc2D6bvg?si=sHwzxNN6azHrpN8k>

**To build from, added:** [LeRobot's SO-101 guide](https://huggingface.co/docs/lerobot/so101), [parts and printing files](https://github.com/TheRobotStudio/SO-ARM100) (Apache 2.0), [recording and training](https://huggingface.co/docs/lerobot/il_robots).

## Build log

Started. What's already done goes here.

*The model names and the three videos were here first. The rest was drafted with AI from the sources above. Links checked on December 25, 2026.*
