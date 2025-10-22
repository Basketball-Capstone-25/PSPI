
'use client';
import { TEAM_SEASON } from "../utils";
import { useState } from "react";

export default function DataExplorer(){
  const seasons = Object.keys(TEAM_SEASON);
  const [season,setSeason] = useState(seasons[0]);
  const teams = Object.keys(TEAM_SEASON[season]||{});
  const [team,setTeam] = useState(teams[0]||"TOR");

  const offense = TEAM_SEASON?.[season]?.[team]?.offense || {};

  return (
    <section className="card">
      <h1 className="h1">Data Explorer</h1>
      <p className="muted">Browse mock offense PPP by play-type.</p>
      <div className="row">
        <label style={{flex:"0 0 200px"}}>Season<br/>
          <select value={season} onChange={e=>{setSeason(e.target.value)}}>
            {seasons.map(s=><option key={s} value={s}>{s}</option>)}
          </select>
        </label>
        <label style={{flex:"0 0 200px"}}>Team<br/>
          <select value={team} onChange={e=>setTeam(e.target.value)}>
            {Object.keys(TEAM_SEASON[season]||{}).map(t=><option key={t} value={t}>{t}</option>)}
          </select>
        </label>
      </div>
      <table className="table">
        <thead><tr><th>Play Type</th><th>PPP (Offense)</th></tr></thead>
        <tbody>
          {Object.entries(offense).map(([pt, val])=> (
            <tr key={pt}><td>{pt}</td><td>{val.toFixed(2)}</td></tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
