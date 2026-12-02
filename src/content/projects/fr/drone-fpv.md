---
title: 'Conception, Prototypage et Réglage de Drones FPV'
description: 'Modélisation CAO sous Autodesk Fusion 360, fabrication additive FDM, assemblage électronique, réglage fin des boucles PID et validation en vol dynamique.'
date: '2024-2025'
year: 2025
status: 'completed'
role: 'Autodidacte'
tags:
  [
    'Autodesk Fusion 360',
    'Impression 3D FDM (TPU/PETG)',
    'Betaflight',
    'Contrôle PID',
    'Soudure CMS',
    'Télémétrie',
  ]
category: 'embedded'
featured: true
order: 1
lang: 'fr'
---

## 1. Contexte & Cahier des charges

La conception d'un drone FPV (_First Person View_) de compétition ou de prise de vue dynamique constitue un défi mécatronique complet : il s'agit de concilier une rigidité mécanique extrême, une masse minimale (rapport poussée/poids > 8:1), une immunité électromagnétique face aux bruits parasites et une dynamique d'asservissement rapide et stable.

### Spécifications cibles :

- **Masse à vide (sans batterie)** : < 380 g
- **Format géométrique** : Châssis True-X 5 pouces pour une symétrie parfaite des flux d'air
- **Tension d'alimentation** : 6S LiPo (22.2 V nominal, pic à 25.2 V)
- **Taux de rafraîchissement des boucles de contrôle** : Boucle gyroscope à 8 kHz, protocole ESC DShot600
- **Exigences thermiques & vibratoires** : Absorption des vibrations mécaniques haute fréquence pour préserver le filtre gyroscopique IMU (Inertial Measurement Unit).

---

## 2. Architecture & Choix techniques

```
      [Batterie LiPo 6S 1300mAh]
                 │
                 ▼
       [PDB / ESC 4-en-1 55A] ──(DShot600)──► [4x Moteurs Brushless 2207 1950KV]
                 │
            (VBAT + GND)
                 ▼
   [Flight Controller STM32 F7/H7] ◄──(SPI 8kHz)── [Gyroscope ICM-42688P]
        │              ▲
     (UART)          (CRSF)
        ▼              │
[Émetteur Vidéo HD]   [Récepteur ELRS 2.4GHz]
```

### Nomenclature technique :

| Sous-système         | Composant / Technologie                      | Rôle & Justification                                                               |
| :------------------- | :------------------------------------------- | :--------------------------------------------------------------------------------- |
| **Structure**        | Carbone T700 5 mm + Pièces Fusion 360        | Rigidité maximale contre la torsion des bras                                       |
| **Pièces imprimées** | TPU 95A & PETG (FDM)                         | Amortissement des chocs et support caméra avec angle réglable (25° - 45°)          |
| **Unité de calcul**  | Contrôleur de vol STM32F722                  | Traitement en temps réel du filtrage numérique (biquad & filtres notch dynamiques) |
| **Propulsion**       | Moteurs 2207 1950KV + Hélices tripales 51466 | Optimisation du couple bas régime et réactivité instantanée                        |
| **Liaison radio**    | ExpressLRS 2.4 GHz (Packet rate 500 Hz)      | Latence de commande ultra-faible (< 3 ms) et protocole Packet Error Correction     |

---

## 3. Défis d'Ingénierie & Solutions

### A. Filtrage des bruits vibratoires sur le capteur inertiel

**Problème :** Lors des fortes montées en régime, les moteurs brushless et les vortex d'hélices génèrent des harmoniques vibratoires (150 Hz – 450 Hz) saturant l'accéléromètre/gyroscope MEMS, provoquant une dérive de l'asservissement et une surchauffe des bobinages moteurs.

**Solution mise en œuvre :**

1. **Montage mécanique flottant** : Conception d'œillets sur-mesure en silicone et entretoises en TPU absorbant l'énergie vibratoire résiduelle.
2. **Filtrage logiciel avancé (Betaflight)** :
   - Mise en place d'un filtre passe-bas PT1 dynamique couplé à un filtre _RPM Notch Filter_ asservi à la télémétrie bidirectionnelle DShot des contrôleurs moteurs.
   - Atténuation ciblée de la fréquence fondamentale de chaque moteur en temps réel.

```c
// Exemple de principe du filtre notch RPM asservi
void apply_rpm_notch(float gyro_data[], float motor_frequency[]) {
    for (int i = 0; i < 4; i++) {
        float f_notch = motor_frequency[i];
        notch_filter_update(&gyro_filter[i], gyro_data, f_notch, Q_FACTOR);
    }
}
```

### B. Optimisation de la distribution des masses et inertie

Chaque millimètre compte pour réduire le moment d'inertie polaire $I_z$ : les composants les plus denses (ESC 4-en-1 et pack batterie) ont été recentrés au barycentre strict de l'appareil. La caméra HD a été avancée au millimètre près avec une protection en TPU conçue pour absorber les impacts frontaux sans transmettre d'effort de cisaillement au circuit imprimé.

---

## 4. Tuning des Boucles PID & Métrologie

Le réglage de la dynamique de vol a été effectué par analyse de télémétrie embarquée (Blackbox Flash 16 Mo) :

- **P (Proportionnel)** : Augmenté progressivement jusqu'à apparition d'une légère oscillation haute fréquence à fond de gaz, puis abaissé de 12 %.
- **I (Intégral)** : Ajusté pour compenser l'effet d'assiette dans les virages serrés et maintenir l'attitude sans accumulation de dérive (_Anti-Windup_ actif).
- **D (Dérivée)** : Calibré pour amortir le dépassement (_overshoot_) des mouvements de roulis/tangage sans chauffer les moteurs.
- **Feedforward (FF)** : Réglage fin pour une réponse immédiate aux entrées des manches sans temps mort.

---

## 5. Résultats & Perspectives

- **Bilan masse finale** : 365 g à vide (objectif atteint < 380 g).
- **Vitesse maximale mesurée** : 158 km/h en pointe (mesure télémétrique GPS).
- **Stabilité de vol** : Réponse indicielle avec un dépassement inférieur à 3 % et absence totale d'oscillations parasites lors des décélérations brutales (_propwash_).
- **Perspectives** : Intégration d'un module d'enregistrement vidéo embarqué 4K stabilisé avec flux de métadonnées gyroscopiques brutes pour post-traitement cinématique sous Gyroflow.
