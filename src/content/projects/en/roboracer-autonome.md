---
title: '1/14th Scale Autonomous Car: Inspired by F1TENTH'
description: 'Development of a 1/14 scale autonomous vehicle (Roboracer) combining multi-sensor fusion (2D LiDAR, wide-angle camera), embedded computer vision, and behavior cloning.'
date: '2026-present'
year: 2026
status: 'in-progress'
role: 'Self-taught'
tags:
  [
    'Python',
    'OpenCV',
    'ROS 2',
    '2D LiDAR',
    'Raspberry Pi / Jetson',
    'Behavior Cloning',
    'PWM / Servo Control',
    'Kalman Filter',
  ]
category: 'robotics'
featured: true
order: 2
lang: 'en'
---

## 1. Context & Engineering Specifications

The goal of this project is to engineer an autonomous miniature racing vehicle capable of navigating at high speed on a bounded indoor circuit with unexpected obstacles, maintaining an optimal race line without human intervention.

### Core Technical Objectives:

- **Target track speed**: Autonomous navigation between 15 and 25 km/h.
- **Perception-to-action feedback frequency**: Refresh rate $\ge 30\text{ Hz}$ for throttle and steering commands.
- **Sensory robustness**: High resilience to uneven ambient illumination and dynamic obstacle avoidance.
- **Continuous runtime**: At least 25 minutes of continuous operation on 2S/3S LiPo battery packs.

---

## 2. Hardware & Software Architecture

```
                  ┌──────────────────────┐
                  │ Wide-Angle Camera    │ (60 FPS, 120° FOV)
                  └──────────┬───────────┘
                             │ USB Video Stream
                             ▼
┌──────────────┐     ┌──────────────────────┐     ┌──────────────────────┐
│  2D LiDAR    │────►│ SBC (Jetson Nano /   │────►│ Real-Time Micro-     │
│  360° (10Hz) │     │ Raspberry Pi 4)      │     │ controller (RP2040)  │
└──────────────┘     │ AI Pipeline & Vision │     └──────────┬───────────┘
                     └──────────────────────┘                │
                                                             ├─► Steering Servo (PWM 50Hz)
                                                             └─► Brushless Motor ESC (PWM)
```

### Software Pipeline Decomposition:

1. **Low-latency optical perception**: Region of interest (ROI) extraction, HSV color thresholding, and continuous lane curvature estimation via Hough transform and polynomial fitting.
2. **LiDAR spatial awareness**: 360° obstacle clustering and repulsive field vector calculation (_Artificial Potential Fields_).
3. **Driving policy (Behavior Cloning)**: Lightweight convolutional neural network (inspired by the NVIDIA DAVE-2 architecture) trained on expert driving logs to predict steering angle $\theta_{\text{steer}}$.
4. **Deterministic hardware layer**: Microcontroller hardware PWM generation eliminating OS-level scheduling jitter.

---

## 3. Engineering Challenges & Mitigations

### A. Steering jitter and execution latency

**Challenge:** On a multi-tasking Linux OS, kernel interrupts and background I/O induced up to 40 ms of jitter on the servo GPIO pin, destabilizing vehicle control at high velocity.

**Mitigation:**
Strict decoupling between edge computing and actuation. The host SBC computes steering setpoints and transmits them over a high-baudrate serial UART link (115200 bps) to an RP2040 microcontroller running a deterministic 100 Hz timer loop, reducing PWM jitter to under $10\,\mu\text{s}$.

```python
# Simplified steering regulation with derivative latency compensation
def compute_steering_command(lane_center_px, img_width_px, previous_error, dt):
    # Normalized lateral error
    error = (lane_center_px - (img_width_px / 2.0)) / (img_width_px / 2.0)

    # Proportional and Derivative control gains
    kp = 0.85
    kd = 0.12
    derivative = (error - previous_error) / dt if dt > 0 else 0.0

    steering_angle = (kp * error) + (kd * derivative)
    return max(-1.0, min(1.0, steering_angle)), error
```

### B. Dynamic lighting variations

**Challenge:** Floor reflections and indoor fluorescent flicker caused sporadic segmentation dropouts in the color-based vision pipeline.

**Mitigation:**
Implemented Contrast Limited Adaptive Histogram Equalization (CLAHE) coupled with sensor fusion: if visual track confidence falls below an adaptive threshold, the system gracefully degrades to a LiDAR-based _Follow the Gap_ contour-tracking algorithm.

---

## 4. Performance Metrics & Validation

| Evaluation Metric           | Measured Value            | Initial Spec Target |
| :-------------------------- | :------------------------ | :------------------ |
| **Full loop latency**       | 24 ms (~41 FPS)           | < 33 ms (30 FPS)    |
| **Max lateral deviation**   | < 6.5 cm from center line | < 10 cm             |
| **PWM timing jitter**       | < 8 $\mu$s                | < 25 $\mu$s         |
| **Continuous runtime**      | 32 minutes                | > 25 minutes        |
| **Lap time (35 m circuit)** | 7.8 s (10-lap average)    | < 10.0 s            |

---

## 5. Engineering Takeaways & Future Work

- Implementation of visual-inertial odometry via Extended Kalman Filter (EKF) combining optical flow and a 6-DOF IMU.
- Planned migration to **ROS 2 Humble** with real-time micro-ROS nodes running on STM32 / RP2040 hardware.
