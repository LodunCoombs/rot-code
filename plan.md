================================================================================
ROTCODE: THE OFFICIAL BLUEPRINT
================================================================================

1. CORE GAME LOOP

---

1. Initial State: Player starts with 10,000 Aura (from the "skibidi" problem).
2. Active Play: Player waits 600 seconds to solve a "Low Aura" problem (+10,000 Aura).
3. Passive Play: Player buys items that generate Aura Per Second (APS).
4. Progression: Reaching Aura milestones allows for a "Prestige."
5. Prestige: Resets Aura and Shop Items, but grants "Sigma Points."

6. THE SIGMA SYSTEM (PRESTIGE)

---

Rotcode uses a "Two-Track" Prestige system to ensure the player never gets weaker.

A. Lifetime Sigma (The Rank):

- Tracks the total number of Sigma points the player has EVER earned.
- FORMULA: Global Multiplier = 1 + (LifetimeSigma \* 0.25)
- This bonus is PERMANENT and never decreases.

B. Sigma Shards (The Wallet):

- Points earned during the current prestige event.
- Used to buy items in the "Gigachad Store" (Artifacts).
- FORMULA TO CALCULATE POINTS AT PRESTIGE:
  Points = floor( sqrt( CurrentRunLifetimeAura / 4000 ) )

3. MATHEMATICAL FORMULAS

---

A. Shop Cost Scaling:
New Cost = BaseCost \* (1.25 ^ CurrentLevel)
(Example: Level 0 costs 1000. Level 1 costs 1250. Level 2 costs 1562.)

B. Tick Interval & Overflow:

- Base Interval: 5.0 seconds.
- Hard Cap: 0.1 seconds (10 ticks per second).
- Logic:
  If CalculatedInterval < 0.1:
  ActualInterval = 0.1
  OverflowMultiplier = 0.1 / CalculatedInterval
  Else:
  ActualInterval = CalculatedInterval
  OverflowMultiplier = 1.0

C. Aura Per Second (APS):
APS = ((SumOfPassiveBenefits _ VideoMultipliers _ OverflowMultiplier) / ActualInterval) \* GlobalPrestigeMultiplier

4. THE AURA SHOP (NORMAL ITEMS)
on
---

| Item ID          | Name                 | Base Cost | Base Benefit | Type         | Description / Logic                     |
| ---------------- | -------------------- | --------- | ------------ | ------------ | --------------------------------------- |
| gamers-brainrot  | Gamer Brainrot       | 100       | +5 Aura      | PASSIVE      | Early game bread and butter.            |
| oddly-satisfying | Oddly Satisfying     | 1,200     | +25% Active  | ACTIVE_MULT  | Increases problem solve reward.         |
| cat-memes        | Cat Memes            | 8,000     | +20 Aura     | PASSIVE      | Solid mid-tier passive.                 |
| two-video        | Double Vision        | 20,000    | 2.0x         | MULTIPLIER   | Multiplies ALL passive income by 2.     |
| skill-issue      | Skill Issue          | 50,000    | +150% Active | ACTIVE_MULT  | Massive boost to manual solving.        |
| ai-chaos         | AI Chaos             | 25,000    | +50 Aura     | PASSIVE      | High tier passive income.               |
| ipad-kid         | iPad Kid Mode        | 60,000    | 4.0x         | MULTIPLIER   | Multiplies ALL passive income by 4.     |
| chatgpt-pro      | ChatGPT Pro          | 75,000    | 0.25 (25%)   | SYNERGY      | Adds 25% of your APS to Click Reward.   |
| ctrl-v           | Ctrl+C Ctrl+V        | 150,000   | +300 Aura    | PASSIVE      | Late game bridge.                       |
| rizz             | Rizz                 | 400,000   | 0.10 (10%)   | PASSIVE_MULT | +10% Passive Power per level.           |
| gigachad         | Gigachad Exclusive   | 10M       | 2.0x Speed   | SPEED        | Cuts tick interval in half.             |
| dead-internet    | Dead Internet Theory | 5 Billion | 10.0x        | FINAL_MULT   | The "Victory" item. 10x Global Passive. |

5. THE GIGACHAD STORE (ARTIFACTS)

---

Accessible only after the first Prestige. Use Sigma Shards to purchase.

| Artifact ID | Name              | Shard Cost | Effect                                   |
| ----------- | ----------------- | ---------- | ---------------------------------------- |
| dads-card   | Dad's Credit Card | 5 Shards   | Start every run with 40,000 Aura.        |
| overclocker | The Overclocker   | 5 Shards   | Reduces base interval from 5.0s to 3.5s. |

We will likely add more later

6. RETENTION & VIRAL MECHANICS (THE "JUICE")

---

1. The "10-Minute Dopamine Fix":
   Because the first 10,000 Aura lets you buy 15-20 levels of Gamer Brainrot immediately,
   your APS will reach ~100 quickly. This allows the player to buy a "Cat Meme" at the
   2-minute and 5-minute marks, ensuring they don't get bored waiting for the
   10-minute problem timer.

2. Visual Feedback:

   - Intervals 5.0s to 2.0s: Standard progress bar.
   - Intervals 1.9s to 0.5s: Progress bar starts vibrating.
   - Intervals < 0.5s: Progress bar glows gold and numbers bounce.

3. "Buy Max" Logic:
   Crucial for Run 3. The code must calculate how many levels of an item the
   player can afford using the Geometric Series formula to avoid lag:
   CostToBuyN = CurrentCost \* (1 - 1.25^N) / (1 - 1.25)

4. MILESTONE TARGETS FOR BALANCING

---

- Run 1 (Goal 1M): Expected Time 70 Minutes.
- Run 2 (Goal 10M): Expected Time 40 Minutes.
- Run 3 (Goal 5B): Expected Time 2 Hours.
- Total Completion: ~4 Hours of gameplay.

================================================================================
