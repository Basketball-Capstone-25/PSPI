
'use client';
import { useState } from "react";
import { TEAM_SEASON, baselineRank } from "../utils";

export default function Matchup(){
  const seasons = Object.keys(TEAM_SEASON);
  const [season,setSeason] = useState(seasons[0]);
  const teamKeys = Object.keys(TEAM_SEASON[season]||{});
  const [our,setOur] = useState(teamKeys[0]||"TOR");
  const [opp,setOpp] = useState(teamKeys[1]||"BOS");
  const [k,setK] = useState(5);
  const rows = baselineRank({season, our, opp, k});

  return (
    <section className="card">
      <h1 className="h1">Matchup Console <span className="badge">Baseline</span></h1>
      <p className="muted">Rank Top-K play-types using a transparent baseline formula.</p>

      <div className="row">
        <label>Season<br/>
          <select value={season} onChange={e=>setSeason(e.target.value)}>
            {seasons.map(s=><option key={s} value={s}>{s}</option>)}
          </select>
        </label>
        <label>Our Team<br/>
          <select value={our} onChange={e=>setOur(e.target.value)}>
            {Object.keys(TEAM_SEASON[season]||{}).map(t=><option key={t} value={t}>{t}</option>)}
          </select>
        </label>
        <label>Opponent<br/>
          <select value={opp} onChange={e=>setOpp(e.target.value)}>
            {Object.keys(TEAM_SEASON[season]||{}).map(t=><option key={t} value={t}>{t}</option>)}
          </select>
        </label>
        <label>Top-K<br/>
          <input className="input" type="number" min={1} max={10} value={k} onChange={e=>setK(Number(e.target.value))}/>
        </label>
      </div>

      <table className="table">
        <thead>
          <tr><th>#</th><th>Play Type</th><th>Pred PPP</th><th>Our PPP</th><th>Their PPP Allowed</th><th>Rationale</th></tr>
        </thead>
        <tbody>
          {rows.map((r,idx)=> (
            <tr key={r.playType} className={idx===0 ? "top1" : ""}>
              <td>{idx+1}</td>
              <td>{r.playType}</td>
              <td>{r.PPP_pred.toFixed(3)}</td>
              <td>{r.PPP_off.toFixed(3)}</td>
              <td>{r.PPP_def.toFixed(3)}</td>
              <td>{`${(r.PPP_off - r.PPP_def >= 0 ? "+" : "")}${r.PPP_gap.toFixed(2)} PPP vs their ${r.playType} allowed`}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
