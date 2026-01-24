import math

# ==========================================
# CONFIGURATION
# ==========================================
BASE_PASSIVE_INTERVAL = 5.0
MIN_INTERVAL_CAP = 0.1 
COST_MULTIPLIER = 1.25  
SIGMA_DIVISOR = 4000   
PASSIVE_SIGMA_BONUS = 0.25 
PROBLEMS_CONFIG = [("Low Aura", 10000, 600)] 

SHOP_ITEMS = {
    # Starters (Cheaper to fix the first 10 mins)
    "gamers-brainrot": { "name": "Gamer Brainrot", "base_cost": 100, "base_benefit": 5, "type": "PASSIVE_ADD" },
    "oddly-satisfying": { "name": "Oddly Satisfying", "base_cost": 1200, "base_benefit": 0.25, "type": "ACTIVE_MULT" },
    "cat-memes": { "name": "Cat Memes", "base_cost": 8000, "base_benefit": 20, "type": "PASSIVE_ADD" },
    "two-video": { "name": "Double Vision", "base_cost": 20000, "base_benefit": 2.0, "type": "VIDEO_MULT", "max_level": 1 },
    "meme-vault": { "name": "Meme Vault", "base_cost": 25000, "base_benefit": 0.60, "type": "ACTIVE_MULT" },
    "ai-chaos": { "name": "AI Chaos", "base_cost": 25000, "base_benefit": 50, "type": "PASSIVE_ADD" },
    "ipad-kid": { "name": "iPad Kid Mode", "base_cost": 60000, "base_benefit": 4.0, "type": "VIDEO_MULT", "prereq": "two-video", "max_level": 1 },
    "chatgpt-pro": { "name": "ChatGPT Pro", "base_cost": 75000, "base_benefit": 0.25, "type": "SYNERGY", "max_level": 1 },
    "skill-issue": { "name": "Skill Issue", "base_cost": 50000, "base_benefit": 1.5, "type": "ACTIVE_MULT" },
    "ctrl-v": { "name": "Ctrl+C Ctrl+V", "base_cost": 150000, "base_benefit": 300, "type": "PASSIVE_ADD" },
    # NERFED RIZZ: Now a Multiplier for Passive Items, not a Global Speed boost
    "rizz": { "name": "Rizz", "base_cost": 400000, "base_benefit": 0.10, "type": "PASSIVE_MULT" },
    "gigachad": { "name": "Gigachad Exclusive", "base_cost": 10_000_000, "base_benefit": 2.0, "type": "PASSIVE_SPEED", "max_level": 1 },
    "dead-internet": { "name": "Dead Internet Theory", "base_cost": 5_000_000_000, "base_benefit": 10.0, "type": "PASSIVE_MULT_FINAL", "max_level": 1 }
}

class DeepDiveSimulator:
    def __init__(self):
        self.sigma = 0
        self.upgrades = {"overclocker": 0, "dads-card": 0}

    def get_stats(self, levels, prestige_mult, base_interval):
        # 1. Base Passive
        base_passive = sum([SHOP_ITEMS[k]['base_benefit'] * levels[k] for k in SHOP_ITEMS if SHOP_ITEMS[k]['type'] == 'PASSIVE_ADD'])
        
        # 2. Rizz Buff (Now multiplies passive aura)
        rizz_mult = 1.0 + (levels.get("rizz", 0) * SHOP_ITEMS["rizz"]["base_benefit"])
        base_passive *= rizz_mult

        # 3. Video Multipliers
        vid_mult = 1.0
        if levels["ipad-kid"] > 0: vid_mult = 4.0
        elif levels["two-video"] > 0: vid_mult = 2.0
        if levels.get("dead-internet", 0) > 0: vid_mult *= SHOP_ITEMS["dead-internet"]["base_benefit"]

        # 4. Speed Logic
        raw_speed_mult = 1.0
        if levels["gigachad"] > 0: raw_speed_mult *= 2.0
        
        calc_interval = base_interval / raw_speed_mult
        actual_interval = max(MIN_INTERVAL_CAP, calc_interval)
        overflow_mult = MIN_INTERVAL_CAP / calc_interval if calc_interval < MIN_INTERVAL_CAP else 1.0
            
        aps = ((base_passive * vid_mult * overflow_mult) / actual_interval) * prestige_mult

        # 5. Active Reward
        act_mult = sum([SHOP_ITEMS[k]['base_benefit'] * levels[k] for k in SHOP_ITEMS if SHOP_ITEMS[k]['type'] == 'ACTIVE_MULT'])
        synergy = (aps * 0.25) if levels.get("chatgpt-pro", 0) > 0 else 0
        p_reward = math.floor((PROBLEMS_CONFIG[0][1] * (1.0 + act_mult) + synergy) * prestige_mult)

        return aps, p_reward, actual_interval, overflow_mult

    def run_run(self, target_aura, run_id):
        unspent = self.sigma - (sum([v * 5 for v in self.upgrades.values()]))
        prestige_mult = 1.0 + (unspent * PASSIVE_SIGMA_BONUS)
        base_int = max(0.5, BASE_PASSIVE_INTERVAL - (self.upgrades["overclocker"] * 1.5))
        
        cash = 10000 + (30000 if self.upgrades["dads-card"] > 0 else 0)
        lifetime = cash
        time = 0
        levels = {k: 0 for k in SHOP_ITEMS.keys()}
        next_prob = 600
        last_log_time = 0

        print(f"\n{'='*20} RUN {run_id} (Target: {target_aura:,}) {'='*20}")

        while lifetime < target_aura:
            aps, rew, cur_int, over_m = self.get_stats(levels, prestige_mult, base_int)
            
            # ROI Decision
            best_k, best_roi = None, float('inf')
            for k, d in SHOP_ITEMS.items():
                if levels[k] >= d.get('max_level', 999): continue
                if d.get('prereq') and levels[d['prereq']] == 0: continue
                cost = math.floor(d['base_cost'] * (COST_MULTIPLIER ** levels[k]))
                temp = levels.copy(); temp[k] += 1
                n_aps, n_rew, _, _ = self.get_stats(temp, prestige_mult, base_int)
                gain = (n_aps - aps + (n_rew - rew)/600)
                if gain > 0:
                    roi = cost / gain
                    if roi < best_roi: best_roi = roi; best_k = k; b_cost = cost

            wait_money = (b_cost - cash) / aps if best_k and cash < b_cost and aps > 0 else 0
            
            if best_k and cash >= b_cost:
                cash -= b_cost; levels[best_k] += 1
                if run_id == 1 or b_cost > 100000:
                    print(f"[{int(time//60):>2}m {int(time%60):02}s] Bought {SHOP_ITEMS[best_k]['name']} (Cash: {int(cash):,})")
                continue
            
            skip = min(next_prob - time, wait_money if best_k and aps > 0 else 999)
            if skip < 0.1: skip = 0.1
            time += skip; cash += skip * aps; lifetime += skip * aps
            
            if time >= next_prob:
                cash += rew; lifetime += rew; next_prob += 600
                if run_id == 1:
                    print(f"[{int(time//60):>2}m {int(time%60):02}s] Solved Problem (+{rew:,})")

        print(f"\nRUN {run_id} COMPLETE")
        print(f"Time: {int(time//3600)}h {int((time%3600)//60)}m")
        print(f"Final APS: {aps:,.1f} | Final Active Reward: {rew:,}")
        
        self.sigma = math.floor(math.sqrt(lifetime / SIGMA_DIVISOR))
        return levels

if __name__ == "__main__":
    sim = DeepDiveSimulator()
    
    # RUN 1
    sim.run_run(1_000_000, 1)
    
    # Prestige logic
    if sim.sigma >= 5: sim.upgrades["dads-card"] = 1
    if sim.sigma >= 10: sim.upgrades["overclocker"] = 1
    
    # RUN 2
    sim.run_run(10_000_000, 2)
    
    # RUN 3
    sim.run_run(5_000_000_000, 3)