
export const PLAY_TYPES = [
  "Transition","Isolation","PnR Ball-Handler","PnR Roll-Man","Spot-Up",
  "Off Screen","Hand Off","Cut","Post-Up","Putbacks"
];

// Example hard-coded season data (PPP offense/defense-allowed); values illustrative only
export const TEAM_SEASON = {
  "2024-25":{
    "TOR": { offense: { "PnR Ball-Handler":0.92, "Spot-Up":1.01, "Cut":1.28, "Transition":1.18, "Post-Up":0.89, "Off Screen":1.05, "Isolation":0.86, "Hand Off":0.98, "PnR Roll-Man":1.19, "Putbacks":1.31 } },
    "BOS": { defense: { "PnR Ball-Handler":0.86, "Spot-Up":0.96, "Cut":1.20, "Transition":1.11, "Post-Up":0.88, "Off Screen":0.98, "Isolation":0.82, "Hand Off":0.95, "PnR Roll-Man":1.09, "Putbacks":1.22 } },
    "DEN": { defense: { "PnR Ball-Handler":0.90, "Spot-Up":0.99, "Cut":1.18, "Transition":1.12, "Post-Up":0.93, "Off Screen":1.00, "Isolation":0.85, "Hand Off":0.96, "PnR Roll-Man":1.12, "Putbacks":1.20 } }
  }
};

export function baselineRank({season, our, opp, k=5, wOff=0.7, wDef=0.3}){
  const off = TEAM_SEASON?.[season]?.[our]?.offense || {};
  const def = TEAM_SEASON?.[season]?.[opp]?.defense || {};
  const rows = [];
  for (const p of Object.keys(off)){
    const PPP_off = off[p] ?? 0;
    const PPP_def = def[p] ?? 1.0;
    const PPP_pred = wOff*PPP_off + wDef*(1.0 - PPP_def); // small twist so lower allowed → higher score
    const PPP_gap = (PPP_off - PPP_def);
    rows.push({ playType:p, PPP_off, PPP_def, PPP_pred, PPP_gap });
  }
  rows.sort((a,b)=> b.PPP_pred - a.PPP_pred);
  return rows.slice(0,k);
}
