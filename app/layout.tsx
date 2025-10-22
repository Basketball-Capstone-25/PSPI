
import "./globals.css";
import Nav from "../components/Nav";

export const metadata = {
  title: "Basketball Strategy PSPI",
  description: "UI-focused prototype showing functional areas"
};

export default function RootLayout({ children }: { children: React.ReactNode }){
  return (
    <html lang="en">
      <body>
        <Nav />
        <div className="container">{children}</div>
        <div className="container footer">PSPI v0.1 — UI only, mock data. Baseline ranking uses 0.7*Off + 0.3*(1-Def-allowed). No external data.</div>
      </body>
    </html>
  )
}
