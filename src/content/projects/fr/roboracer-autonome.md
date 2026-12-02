---
title: 'Voiture Autonome 1/14 : Inspiré de F1TENTH'
description: "Développement d'un véhicule autonome échelle 1/14 (Roboracer) combinant fusion de capteurs (LiDAR 2D, caméra grand angle), pipeline de vision et pilotage par apprentissage par imitation."
date: '2026-actuel'
year: 2026
status: 'in-progress'
role: 'Autodidacte'
tags:
  [
    'Python',
    'OpenCV',
    'ROS 2',
    'LiDAR 2D',
    'Raspberry Pi / Jetson',
    'Behavior Cloning',
    'PWM / Servomoteur',
    'Filtrage Kalman',
  ]
category: 'robotics'
featured: true
order: 2
lang: 'fr'
---

## 1. Contexte & Cahier des charges

L'objectif de ce projet est de concevoir un véhicule miniature autonome capable de naviguer à haute vitesse sur un circuit fermé indoor délimité par des rubans et des obstacles imprévus, tout en maintenant une trajectoire optimale sans intervention humaine.

### Objectifs techniques majeurs :

- **Vitesse cible sur circuit** : Navigation fluide entre 15 et 25 km/h en autonomie complète.
- **Boucle de rétroaction perception-action** : Fréquence d'échantillonnage $\ge 30\text{ Hz}$ pour la commande angulaire et l'accélération.
- **Robustesse sensorielle** : Tolérance aux variations d'éclairage ambiant et évitement dynamique d'obstacles statiques ou lents.
- **Consommation énergétique & autonomie** : Au moins 25 minutes de roulage continu sur batterie 2S/3S LiPo.

---

## 2. Architecture Matérielle & Logicielle

```
                  ┌──────────────────────┐
                  │ Caméra Grand Angle   │ (60 FPS, 120° FOV)
                  └──────────┬───────────┘
                             │ Flux vidéo USB
                             ▼
┌──────────────┐     ┌──────────────────────┐     ┌──────────────────────┐
│  LiDAR 2D    │────►│ SBC (Jetson Nano /   │────►│ Microcontrôleur      │
│  360° (10Hz) │     │ Raspberry Pi 4)      │     │ Temps Réel (RP2040)  │
└──────────────┘     │ Pipeline IA & Filtre │     └──────────┬───────────┘
                     └──────────────────────┘                │
                                                             ├─► Servomoteur Direction (PWM 50Hz)
                                                             └─► ESC Moteur Brushless (PWM)
```

### Répartition des responsabilités logicielles :

1. **Perception basse latence** : Découpage de la région d'intérêt (ROI), conversion en espace couleur HSV, seuillage adaptatif et extraction de la courbure des lignes par transformée de Hough et ajustement polynomial.
2. **Perception LiDAR** : Détection des obstacles dans un rayon de 360° et calcul du vecteur de force répulsive (_Artificial Potential Fields_).
3. **Modèle de conduite (Behavior Cloning)** : Réseau de neurones convolutif léger (inspiration architecture NVIDIA DAVE-2) entraîné sur des sessions de pilotage manuel pour prédire l'angle de braquage optimal $\theta_{\text{steer}}$.
4. **Couche temps réel matérielle** : Génération matérielle des signaux PWM sur microcontrôleur dédié pour éviter tout jitter lié à l'OS Linux non temps-réel.

---

## 3. Défis Techniques & Solutions Appliquées

### A. Latence et gigue (_jitter_) de la commande directionnelle

**Défi :** Sous un système d'exploitation généraliste (Linux), les interruptions réseau et le multi-threading introduisaient une gigue de commande pouvant atteindre 40 ms sur la broche GPIO du servo, provoquant un louvoiement à haute vitesse.

**Solution :**
Découplage strict entre l'intelligence bord et l'actionnement. Le processeur applicatif calcule les consignes angulaires et les transmet par liaison série haute vitesse (UART 115200 bauds) à une carte RP2040 exécutant une boucle déterministe à 100 Hz garantissant une gigue PWM inférieure à $10\,\mu\text{s}$.

```python
# Exemple simplifié de régulation d'angle avec compensation de latence
def compute_steering_command(lane_center_px, img_width_px, previous_error, dt):
    # Calcul de l'erreur latérale normalisée
    error = (lane_center_px - (img_width_px / 2.0)) / (img_width_px / 2.0)

    # Terme proportionnel et dérivé
    kp = 0.85
    kd = 0.12
    derivative = (error - previous_error) / dt if dt > 0 else 0.0

    steering_angle = (kp * error) + (kd * derivative)
    return max(-1.0, min(1.0, steering_angle)), error
```

### B. Variabilité des conditions d'éclairage

**Défi :** Les reflets du sol et les néons du bâtiment provoquaient des ruptures de détection du masque de suivi de piste.

**Solution :**
Normalisation automatique d'histogramme (CLAHE) avant binarisation et fusion avec les données du LiDAR 2D : si le score de confiance de la caméra chute sous un seuil paramétrable, l'algorithme bascule automatiquement en mode secours basé sur le suivi des murs et contours par LiDAR (algorithme _Follow the Gap_).

---

## 4. Métriques de Performance & Validation

| Critère d'évaluation              | Valeur mesurée                 | Objectif initial |
| :-------------------------------- | :----------------------------- | :--------------- |
| **Temps de boucle complet**       | 24 ms (~41 FPS)                | < 33 ms (30 FPS) |
| **Dérive latérale maximale**      | < 6.5 cm par rapport au centre | < 10 cm          |
| **Gigue temporelle PWM**          | < 8 $\mu$s                     | < 25 $\mu$s      |
| **Autonomie continue**            | 32 minutes                     | > 25 minutes     |
| **Temps au tour (piste de 35 m)** | 7.8 s (moyenne sur 10 tours)   | < 10.0 s         |

---

## 5. Perspectives d'Évolution

- Implémentation d'une odométrie visuelle monoculaire couplée à un filtre de Kalman étendu (EKF) intégrant une centrale inertielle 6 axes.
- Migration de l'architecture logicielle vers **ROS 2 Humble** avec gestion des contraintes temps-réel via micro-ROS sur microcontrôleur STM32 / RP2040.
