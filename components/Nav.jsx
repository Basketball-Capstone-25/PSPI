
import Link from "next/link";

export default function Nav(){
  return (
    <nav className="nav">
      <Link href="/">Home</Link>
      <Link href="/data-explorer">Data Explorer</Link>
      <Link href="/matchup">Matchup Console (Baseline)</Link>
      <Link href="/context">Context Simulator (ML – mock)</Link>
      <Link href="/glossary">Glossary</Link>
    </nav>
  )
}
