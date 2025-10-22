
export default function Page(){
  return (
    <div className="grid">
      <section className="card">
        <h1 className="h1">Basketball Game Strategy Analysis</h1>
        <p className="muted">Capstone PSPI — Inception Iteration</p>
        <div className="kpi">
          <span className="pill">Functional Areas: Data • Baseline • Context</span>
          <span className="pill">Stories: Explore Data • Rank Plays</span>
          <span className="pill">Status: UI mock</span>
        </div>
      </section>
      <section className="card">
        <h3>What can you do?</h3>
        <ul>
          <li>Browse mock team/season play-type efficiency in <b>Data Explorer</b>.</li>
          <li>Generate a Top-K ranked list of plays in <b>Matchup Console (Baseline)</b>.</li>
          <li>Preview the <b>Context Simulator</b> flow (UI only).</li>
          <li>Look up terms in the <b>Glossary</b>.</li>
        </ul>
      </section>
      <section className="card">
        <h3>Notes</h3>
        <p>This is a UI-focused evolutionary prototype meant to demonstrate navigation and core screens. Data are hard-coded and for demonstration only.</p>
      </section>
    </div>
  )
}
