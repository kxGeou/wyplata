import { cn } from "cn"

/* Podgląd prawdziwego arkusza. Kwoty pochodzą z pliku „Do wypłaty - przykład”. */

const summary = [
  ["Wypłata i wpływy", "5 000,00 zł"],
  ["Rachunki", "-2 129,00 zł"],
  ["Odkładam", "-300,00 zł"],
  ["Zapas", "-150,00 zł"],
  ["Wydatki", "-862,59 zł"],
]

const bills = [
  ["Czynsz", "1 450,00 zł", "15.01.2027", "zapłacone"],
  ["Prąd", "180,00 zł", "20.01.2027", "do zapłaty"],
  ["Internet", "65,00 zł", "18.01.2027", "zapłacone"],
  ["Telefon", "45,00 zł", "25.01.2027", "do zapłaty"],
  ["Rata za laptopa", "210,00 zł", "28.01.2027", "do zapłaty"],
  ["Subskrypcje", "60,00 zł", "05.02.2027", "do zapłaty"],
  ["Karta miejska", "119,00 zł", "12.01.2027", "zapłacone"],
]

const tabs = ["Do wypłaty", "Wydatki", "Rachunki", "Ustawienia"]

function Tabs({ active, className }: { active: string; className?: string }) {
  return (
    <div className={cn("flex gap-4 overflow-hidden border-t bg-white px-4 text-[11px] whitespace-nowrap text-muted-foreground", className)}>
      {tabs.map((t) => (
        <span key={t} className={cn("py-2.5", t === active && "border-t-2 border-brand font-semibold text-brand")}>{t}</span>
      ))}
    </div>
  )
}

function Rows({ rows }: { rows: string[][] }) {
  return rows.map(([a, b]) => (
    <div key={a} className="flex justify-between border-b border-[#e6e6ea] py-[7px]"><span>{a}</span><span className="tabular-nums">{b}</span></div>
  ))
}

export function Phone({ className }: { className?: string }) {
  return (
    <div className={cn("w-[272px] rounded-[46px] bg-[#1d1d1f] p-[9px] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.35)] ring-1 ring-black/10", className)}>
      <div className="relative overflow-hidden rounded-[38px] bg-white text-[12px] leading-tight">
        <div className="absolute top-2.5 left-1/2 h-[22px] w-[78px] -translate-x-1/2 rounded-full bg-[#1d1d1f]" />
        <div className="px-6 pt-3.5 pb-4 text-[11px] font-semibold">9:41</div>
        <div className="mx-3 bg-brand px-3 py-5 text-center text-white">
          <div>Dziś możesz jeszcze wydać</div>
          <div className="my-2 text-[46px] leading-none font-bold tracking-tight">48 zł</div>
          <div>Trzymasz się planu.</div>
        </div>
        <div className="px-4 pt-3 pb-5">
          <Rows rows={[["Dni do wypłaty", "22"], ["Wydane dziś", "23,60 zł"], ["Dziennie od jutra", "74,21 zł"]]} />
          <div className="mt-4 mb-1 font-bold text-brand">Skąd ta kwota</div>
          <Rows rows={summary} />
          <div className="flex justify-between border-b-2 border-brand py-2 font-bold text-brand"><span>Zostało do wypłaty</span><span className="tabular-nums">1 558,41 zł</span></div>
        </div>
        <Tabs active="Do wypłaty" className="pb-3" />
      </div>
    </div>
  )
}

export function BillsWindow({ className }: { className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl bg-white text-[14px] shadow-[0_30px_70px_-30px_rgb(0_0_0/0.35)] ring-1 ring-black/10", className)}>
      <div className="flex h-10 items-center gap-2 border-b bg-[#fafafa] px-4">
        {[0, 1, 2].map((i) => <span key={i} className="size-3 rounded-full bg-[#d5d5da]" />)}
        <span className="ml-3 text-[13px] text-muted-foreground">Do wypłaty, Arkusze Google</span>
      </div>
      <div className="px-7 pt-6 pb-10">
        <div className="mb-4 text-[22px] font-bold text-brand">Rachunki do wypłaty</div>
        <table className="w-full text-left tabular-nums">
          <thead className="bg-brand text-white"><tr>{["Rachunek", "Kwota", "Termin", "Status"].map((h, i) => <th key={h} className={cn("px-3 py-2 font-semibold", i === 1 && "text-right")}>{h}</th>)}</tr></thead>
          <tbody>{bills.map(([n, k, t, s]) => (
            <tr key={n} className="border-b border-[#e6e6ea]"><td className="px-3 py-[9px]">{n}</td><td className="px-3 text-right">{k}</td><td className="px-3">{t}</td><td className={cn("px-3", s === "zapłacone" && "text-[#2e7d5b]")}>{s}</td></tr>
          ))}</tbody>
        </table>
      </div>
      <Tabs active="Rachunki" />
    </div>
  )
}
