
'use client';
import { useState } from "react";
import { baselineRank } from "../utils";

export default function ContextSimulator(){
  const [scoreMargin,setScoreMargin] = useState(0);
  const [period,setPeriod] = useState(2);
  const [time,setTime] = useState(420);
  const [note,setNote] = useState("UI mock only — ML model not implemented in PSPI.");
  const demo = baselineRank({season:"2024-25", our:"TOR", opp:"BOS", k:3});

  return (
    <section className="card">
      <h1 className="h1">Context Simulator <span className="badge">UI Mock</span></h1>
      <p className="muted">Preview how context will drive ML recommendations (no model yet).</p>
      <div className="row">
        <label>Score Margin (us - opp)<br/>
          <input className="input" type="number" value={scoreMargin} onChange={e=>setScoreMargin(Number(e.target.value))}/>
        </label>
        <label>Period<br/>
          <input className="input" type="number" min={1} max={4} value={period} onChange={e=>setPeriod(Number(e.target.value))}/>
        </label>
        <label>Time Remaining (sec)<br/>
          <input className="input" type="number" value={time} onChange={e=>setTime(Number(e.target.value))}/>
        </label>
      </div>
      <div className="card" style={{marginTop:16}}>
        <p className="muted">{note}</p>
        <ol>
          {demo.map(d=>(<li key={d.playType}><b>{d.playType}</b> — rationale: {(d.PPP_off - d.PPP_def >= 0 ? "+" : "")}{d.PPP_gap.toFixed(2)} PPP vs their allowed</li>))}
        </ol>
      </div>
    </section>
  )
}
