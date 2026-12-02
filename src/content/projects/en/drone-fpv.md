---
title: 'Design, Prototyping and Tuning of High-Performance FPV Drones'
description: 'CAD modeling in Autodesk Fusion 360, FDM additive manufacturing, embedded electronics wiring, PID control loop tuning, and flight dynamics telemetry validation.'
date: '2024-2025'
year: 2025
status: 'completed'
role: 'Self-taught'
tags:
  [
    'Autodesk Fusion 360',
    'FDM 3D Printing (TPU/PETG)',
    'Betaflight',
    'PID Control',
    'SMD Soldering',
    'Telemetry',
  ]
category: 'embedded'
featured: true
order: 1
lang: 'en'
---

## 1. Context & Engineering Specifications

Designing a high-performance FPV (_First Person View_) drone for dynamic tracking and racing represents a multi-disciplinary mechatronic challenge: it requires reconciling extreme structural stiffness, minimal weight (thrust-to-weight ratio > 8:1), high electromagnetic immunity against motor switching noise, and rapid, critically-damped feedback control loops.

### Key Specifications:

- **Dry mass (without battery)**: < 380 g
- **Frame geometry**: True-X 5-inch layout ensuring clean symmetrical downwash
- **Supply voltage**: 6S LiPo (22.2 V nominal, 25.2 V peak)
- **Control loop execution rate**: 8 kHz gyroscope sampling, DShot600 digital ESC protocol
- **Thermal & vibration constraints**: Mechanical damping of high-frequency motor harmonics to prevent IMU (Inertial Measurement Unit) sensor saturation.

---

## 2. Architecture & Technical Choices

```
      [6S 1300mAh LiPo Battery]
                 │
                 ▼
       [4-in-1 55A ESC / PDB] ──(DShot600)──► [4x 2207 1950KV Brushless Motors]
                 │
            (VBAT + GND)
                 ▼
    [STM32 F7/H7 Flight Controller] ◄──(SPI 8kHz)── [ICM-42688P Gyroscope]
        │              ▲
     (UART)          (CRSF)
        ▼              │
  [HD Video VTX]      [ELRS 2.4GHz Receiver]
```

### Technical Bill of Materials:

| Subsystem         | Component / Tech                                 | Engineering Role                                                            |
| :---------------- | :----------------------------------------------- | :-------------------------------------------------------------------------- |
| **Structure**     | 5 mm T700 Toray Carbon + Custom Fusion 360 parts | Maximum torsional rigidity across arms                                      |
| **Printed parts** | TPU 95A & PETG (FDM)                             | Vibration damping, shock absorption, and adjustable camera tilt (25° - 45°) |
| **Compute unit**  | STM32F722 flight controller                      | Real-time digital filtering (cascaded biquad & dynamic notch filters)       |
| **Propulsion**    | 2207 1950KV motors + 51466 tri-blade props       | Low-end torque optimization and instantaneous step response                 |
| **Radio link**    | ExpressLRS 2.4 GHz (500 Hz packet rate)          | Sub-3ms control latency with error-correction packets                       |

---

## 3. Engineering Challenges & Solutions

### A. Harmonic noise filtering on the inertial sensor

**Issue:** Under hard throttle transitions, brushless motor commutations and propeller vortex shedding produce high-frequency vibrations (150 Hz – 450 Hz) that pollute the MEMS gyroscope readings, inducing control drift and severe motor heating.

**Engineered Solution:**

1. **Mechanical isolation**: Custom-designed silicone grommets and TPU standoffs isolating the flight controller stack.
2. **Advanced DSP filtering (Betaflight)**:
   - Configured dynamic PT1 low-pass filtering coupled with bidirectional DShot _RPM Notch Filtering_.
   - Targeted real-time notch attenuation tracking the instantaneous fundamental electrical frequency of each motor.

```c
// Concept of telemetry-driven RPM notch filtering
void apply_rpm_notch(float gyro_data[], float motor_frequency[]) {
    for (int i = 0; i < 4; i++) {
        float f_notch = motor_frequency[i];
        notch_filter_update(&gyro_filter[i], gyro_data, f_notch, Q_FACTOR);
    }
}
```

### B. Center of mass & moment of inertia minimization

To minimize polar moment of inertia $I_z$, the densest components (4-in-1 ESC and LiPo pack) were concentrated at the strict barycenter of the craft. Custom CAD TPU mounts protect the optical sensor during high-velocity impacts without transferring shear stress to the main PCB.

---

## 4. PID Loop Tuning & Telemetry Analysis

Dynamic flight response was calibrated using 16 MB on-board Blackbox flash logging:

- **P (Proportional)**: Incrementally increased until minor high-throttle oscillations occurred, then backed off by 12%.
- **I (Integral)**: Calibrated with active Anti-Windup to reject aerodynamic drift during long high-speed cornering.
- **D (Derivative)**: Tuned to dampen pitch/roll step overshoot without triggering thermal spikes in the motor windings.
- **Feedforward (FF)**: Mapped to stick velocity to eliminate initial actuation dead-time.

---

## 5. Results & Metrics

- **Final dry weight**: 365 g (meeting the < 380 g target).
- **Top speed measured**: 158 km/h peak velocity (GPS telemetry log).
- **Control stability**: Critically-damped step response with < 3% overshoot and zero propwash oscillation under violent zero-throttle descents.
- **Future work**: Integration of synchronized high-bitrate gyro metadata logging for post-flight cinematic stabilization in Gyroflow.
