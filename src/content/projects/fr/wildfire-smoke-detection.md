---
title: 'Détection Précoce de Fumées de Feux de Forêt par Deep Learning'
description: "Pipeline de vision par ordinateur en PyTorch pour détecter les fumées de feux de forêt sur caméras de surveillance fixes : entraînement multi-architectures sans fuite de données, évaluation hors domaine sur 84 caméras et filtrage temporel des fausses alertes."
date: 'Automne 2026'
year: 2026
status: 'completed'
role: 'Projet académique (équipe de 4) — Université Laval'
tags:
  [
    'PyTorch',
    'Computer Vision',
    'EfficientNet-B0',
    'Transfer Learning',
    'Grad-CAM',
    'Domain Shift',
    'Python',
    'D-Fire / FIgLib',
  ]
category: 'robotics'
featured: true
order: 3
lang: 'fr'
---

## 1. Contexte & Résultats Clés

Les réseaux de caméras de surveillance installées sur des sommets forestiers produisent en continu un volume d'images qu'un opérateur humain ne peut analyser seul. L'objectif de ce projet, mené durant mon échange à l'Université Laval, était de concevoir et d'évaluer de bout en bout un système de détection automatique capable de repérer un panache de fumée dans les **premières minutes suivant l'éclosion**, tout en maîtrisant les fausses alertes et en mesurant la généralisation réelle à des caméras jamais vues.

### Faits marquants pour un déploiement opérationnel

- **Compromis précision / empreinte embarquée** : **EfficientNet-B0** (4,0 M paramètres, ~1,4 ms/image sur Apple MPS) atteint **AP = 0,978 ± 0,001** et **F1 = 0,942 ± 0,002** sur 3 graines aléatoires sur D-Fire — égalant ResNet50 tout en étant **6× plus léger**.
- **Test hors domaine réaliste** : Évaluation sur **150 séquences réelles FIgLib** (11 733 images, **84 caméras fixes** sur 30 sites) révélant une chute d'environ **37 points d'AP** sans adaptation (AP ≈ 0,60–0,61).
- **Diagnostic *domain shift* vs surapprentissage caméra** : Un affinage rapide de 4 époques sur 21 sites fait remonter l'AP d'EfficientNet-B0 de **0,633 à 0,732**, avec un score **identique sur sites vus (0,732) et sur 9 sites totalement inédits (0,732)**.
- **Réduction des fausses alertes** : Sur **98,6 heures** d'images sans feu, une règle de persistance de **N images consécutives** divise les fausses alertes par **5,5** (de 15,5 à 2,8 FA/h à N = 5) et déjà par **2** dès N = 2 sans perte notable de détection.

---

## 2. Architecture du Pipeline & Protocole Anti-Fuite

La détection est formulée comme une classification binaire d'images (« fumée » / « pas de fumée ») suivie d'un filtrage temporel sur le flux séquentiel de la caméra :

```text
Image caméra (224 × 224) ──► CNN (EfficientNet-B0) ──► Score p ──► Seuil (p ≥ 0,5) ──► N images consécutives ? ──► Alerte
```

### Ingénierie des données sans fuite (*leak-free splitting*)

Le jeu d'entraînement **D-Fire** (21 527 images issues de 3 sources, dont des extraits vidéo consécutifs) ne fournit pas d'identifiant de caméra. Un découpage aléatoire classique aurait placé des images quasi identiques à la fois en entraînement et en validation, gonflant artificiellement les scores.

Pour garantir une évaluation rigoureuse :
- **Test officiel conservé intact** : 4 306 images (48,3 % avec fumée).
- **Validation par tranches contiguës** : 2 600 images extraites par blocs contigus de 100 images par source.
- **Zones tampons anti-fuite** : **470 images écartées** (10 images retirées de part et d'autre de chaque bloc de validation) afin d'éliminer toute proximité temporelle entre train (14 151 images) et validation.

### Protocole d'entraînement reproductible

Quatre architectures ont été comparées sur GPU Tesla T4 : un CNN simple entraîné de zéro comme référence et trois réseaux pré-entraînés sur ImageNet (**MobileNetV3-Large**, **ResNet50**, **EfficientNet-B0**), chacun évalué sur **3 graines aléatoires** (`42, 1, 2`). L'affinage suit une stratégie en deux temps : 1 époque avec le backbone gelé (`lr = 1e-3`), suivie d'un fine-tuning complet avec un taux d'apprentissage 10× plus faible pour le backbone (`1e-4`), optimiseur AdamW, scheduler cosinus et sélection du checkpoint sur l'**Average Precision (AP)** de validation.

---

## 3. Benchmark Multi-Architectures & Explicabilité

![Comparaison des performances AP et F1 des quatre architectures sur le jeu de test D-Fire](/images/projects/wildfire-smoke-detection/benchmark-fr.png)

| Architecture | Paramètres | Latence (MPS) | AP (test D-Fire) | F1 (seuil 0,5) | ROC-AUC |
| :--- | ---: | ---: | ---: | ---: | ---: |
| CNN simple (de zéro, 1 graine) | 0,39 M | 1,60 ms | 0,880 | 0,826 | 0,900 |
| MobileNetV3-Large (3 graines) | 4,20 M | **0,95 ms** | 0,970 ± 0,008 | 0,924 ± 0,015 | 0,975 ± 0,009 |
| ResNet50 (3 graines) | 23,51 M | 2,64 ms | 0,976 ± 0,008 | 0,933 ± 0,017 | 0,979 ± 0,006 |
| **EfficientNet-B0 (3 graines)** | **4,01 M** | 1,41 ms | **0,978 ± 0,001** | **0,942 ± 0,002** | **0,981 ± 0,001** |

- **Transfer learning décisif** : +9 à +10 points d'AP et +10 à +12 points de F1 face au CNN entraîné de zéro.
- **EfficientNet-B0 retenu** : Meilleur score, variance inter-graines la plus faible (`± 0,002` en F1) et empreinte mémoire compatible avec un déploiement sur matériel embarqué.
- **Analyse d'erreurs & Grad-CAM** : L'inspection visuelle et les cartes **Grad-CAM** ont révélé un noyau d'erreurs communes (flammes sans fumée, nuages bas, scènes nocturnes). Des essais de sur-échantillonnage de négatifs difficiles ont légèrement réduit les faux négatifs sans diminuer les faux positifs au seuil fixe 0,5 (écarts dans la variance inter-graines), confirmant que la maîtrise des fausses alertes doit reposer sur la dimension temporelle.

---

## 4. Généralisation Hors Domaine & Filtrage Temporel

### A. Décalage de domaine vs généralisation à des caméras inédites

Évalués sans adaptation sur les **11 733 images FIgLib** (150 séquences couvrant 84 caméras de montagne jamais vues), tous les réseaux pré-entraînés perdent ~37 points d'AP, tandis que le CNN simple retombe au niveau du hasard (AP = 0,498).

Pour trancher entre un surapprentissage au décor des caméras et un véritable *domain shift* (gros plans D-Fire contre panoramas grand angle lointains FIgLib), EfficientNet-B0 a été affiné pendant 4 époques sur **21 sites FIgLib** puis testé séparément sur des séquences inédites de ces sites vus et sur **9 sites totalement absents de l'entraînement** (3 328 images) :

![Comparaison du transfert sans adaptation entre D-Fire et FIgLib et de la généralisation après fine-tuning sur 21 sites](/images/projects/wildfire-smoke-detection/domain-shift-fr.png)

L'AP progresse de **+9,8 points** (0,633 → 0,732) et le F1 de **+16,4 points** (0,487 → 0,652) sur les 9 sites inédits, avec une **AP strictement identique entre sites vus et sites jamais vus (0,732)**. Le modèle généralise donc bien à de nouvelles caméras dès lors que le domaine visuel est représenté à l'entraînement.

### B. Réduction des fausses alertes par règle de persistance

Sur **98,6 heures** d'images sans feu (périodes pré-éclosion des 150 séquences FIgLib, 1 image/min), l'exigence de **N détections consécutives** avant de déclencher une alerte réduit fortement la charge opérationnelle :

![Courbes de réduction des fausses alertes par heure en fonction du nombre N d'images consécutives exigées](/images/projects/wildfire-smoke-detection/persistence-fr.png)

- À **N = 2**, les fausses alertes par heure sont **divisées par 2** (de 15,5 à 7,4 FA/h pour EfficientNet-B0 graine 2) tout en préservant **56,7 %** de détection (contre 57,3 % à N = 1).
- À **N = 5**, elles chutent à **2,8 FA/h (÷ 5,5)**, au prix d'un délai supplémentaire de quelques minutes.
- L'analyse de sensibilité sur 309 images annotées montre que les plus petits panaches repérés ne représentent que **0,020 % à 0,028 %** de la surface de l'image (médiane ~0,4 %).

---

## 5. Limites Identifiées & Pistes d'Ingénierie

L'audit par condition environnementale sur FIgLib (EfficientNet-B0, seuil fixe 0,5) met en lumière des points précis à adresser avant mise en production :

| Condition terrain (FIgLib) | Séquences | Rappel (seuil 0,5) | Constat technique |
| :--- | ---: | ---: | :--- |
| Journée (11 h–17 h) | 121 | 0,43 | Meilleure plage opérationnelle (AP = 0,639) |
| Matin / brume (5 h–11 h) | 39 | 0,17 | Brume et éclairage rasant pénalisent le contraste (AP = 0,398) |
| Nuit (21 h–5 h) | 5 | 0,09 | AP élevée (0,846) mais probabilités sous-calibrées sous 0,5 |
| Caméras monochromes | 10 | 0,05 | Modèles entraînés en couleur ; AP correcte (0,645), seuil inadapté |

### Axes d'amélioration prioritaires

1. **Calibration des probabilités** (*temperature scaling* et seuil calibré sur le domaine cible) : le décalage entre AP correcte et faible rappel de nuit ou en monochrome montre que le signal est présent mais mal calibré.
2. **Enrichissement ciblé des données** : intégrer dès l'entraînement des vues grand angle, en niveaux de gris, de nuit et par brume matinale.
3. **Architecture spatio-temporelle** : exploiter la fixité des caméras (soustraction de fond, différences inter-images ou modèles spatio-temporels) pour distinguer un panache ascendant d'un nuage stationnaire ou d'une salissure du dôme optique.

---

*Jeux de données publics utilisés : **D-Fire** (de Venâncio et al., 2022) et **FIgLib** (Dewangan et al., 2022 — séquences fournies par HPWREN, UC San Diego).*
