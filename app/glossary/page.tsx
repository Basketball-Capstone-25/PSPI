
export default function Glossary(){
  const items = [
    { term:"PPP (Points Per Possession)", def:"Total points divided by number of possessions. Higher is better."},
    { term:"Play Type", def:"Categorization of an offensive action, e.g., Pick-and-Roll (Ball-Handler), Spot-Up."},
    { term:"Top-K", def:"Show the top K ranked items given a scoring rule."},
    { term:"Predicted PPP (Baseline)", def:"0.7×Our PPP + 0.3×(1 − Opponent PPP allowed), illustrative only."},
    { term:"Rationale Line", def:"Short explanation derived from driver stats, e.g., '+0.12 PPP vs their PnR-BH allowed'."},
  ];
  return (
    <section className="card">
      <h1 className="h1">Glossary</h1>
      <ul>
        {items.map(i => <li key={i.term}><b>{i.term}:</b> {i.def}</li>)}
      </ul>
    </section>
  )
}
