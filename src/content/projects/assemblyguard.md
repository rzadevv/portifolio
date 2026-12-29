---
title: AssemblyGuard
summary: A simulated robot arm that finds a socket by camera and plugs in a connector by feel.
order: 2
year: 2026
links:
  - { label: Source, href: "https://github.com/rzadevv/AssemblyGuard" }
---

Plugging in a connector is easy for people and hard for a robot. Here the gap around the plug is only 0.15 to 0.30 mm, and at the start the robot knows where the socket is only to within about 6 mm. A camera is often not exact enough to close that gap, so the robot looks first and then feels its way in.

Everything runs in simulation, with a Franka FR3 in MuJoCo. It has not been tested on a real robot.

<figure>
  <video data-loop controls muted loop playsinline preload="metadata" poster="/media/assemblyguard-run.jpg" width="1280" height="640" aria-label="The robot arm looks at the socket three times, searches for the opening by touch, pushes the plug in until the latch clicks, lets go, and the plug holds a 10 newton pull.">
    <source src="/media/assemblyguard-run.mp4" type="video/mp4">
  </video>
  <figcaption>A recorded test run, redrawn in Blender and played at 1.5× speed.</figcaption>
</figure>

## Approach

A small neural network looks at three wrist-camera pictures and estimates where the socket is and how sure it is. A flow-matching policy then plans short movements from force and position. It first learned from a scripted search, then practised with PPO, which adds small corrections on top.

A run counts only if the robot says it is done and the plug then holds a 10&nbsp;N pull.

## What was difficult

The first policy completed only 61% of parts by touch alone when the socket was typically 2 mm off. Three times as many demonstrations added 0.3 points. The script it copied never turned the plug, so the policy could not learn to. Demonstrations that turned the plug and searched wider added 28 points.

## Results

With light and patterns the camera network had never seen, the robot plugged in 99.85% of 2,000 new parts. Pushing straight down after looking got 97.3%. The difference shows when the camera is off: with 2.5 to 3 mm of error left, touch still completes 98% of parts and pushing straight completes none.

The learned policy does not beat a well-tuned script. By touch alone they are level, at 98.6% and 98.5% of 10,000 parts. What helps is the search, not that it is learned.

<figure>
  <img src="/media/assemblyguard-results.svg" width="1200" height="500" loading="lazy" alt="Two line charts of parts completed against position error. With the camera, pushing straight collapses beyond 1.5 mm while the learned policy and the tuned script stay above 85%. By touch alone, the final policy and the tuned script stay together, far above the first policy.">
  <figcaption>Left: with the camera, by the error left after looking. Right: by touch alone, on 1,000 development parts.</figcaption>
</figure>
