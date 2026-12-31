import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

const pln = (x: number) => `${Math.floor(x + 1e-9).toLocaleString("pl-PL")} zł`
const up = (x: number) => `${Math.ceil(x - 1e-9).toLocaleString("pl-PL")} zł`

const fields = [
  { id: "account", label: "Mam teraz na koncie", unit: "zł" },
  { id: "bills", label: "Rachunki do zapłacenia", unit: "zł" },
  { id: "savings", label: "Chcę zostawić", unit: "zł" },
  { id: "days", label: "Dni do wypłaty", unit: "dni" },
] as const

type Id = (typeof fields)[number]["id"]

export function Calculator() {
  const [v, setV] = useState<Record<Id, string>>({ account: "2530", bills: "495", savings: "450", days: "22" })
  const [spent, setSpent] = useState(0)

  const num = (id: Id) => Math.max(0, parseFloat(v[id].replace(",", ".")) || 0)
  const days = Math.min(35, Math.max(1, Math.round(num("days"))))
  const pool = num("account") - num("bills") - num("savings")
  const left = Math.max(0, pool / days) - spent
  const tomorrow = days > 1 ? Math.max(0, (pool - spent) / (days - 1)) : 0
  const next = days > 1 ? ` Od jutra: ${pln(tomorrow)} dziennie.` : ""

  const message =
    pool < 0 ? `Do wypłaty brakuje ${up(-pool)}.`
    : left < -0.004 ? `Dziś ponad limit o ${up(-left)}.${next}`
    : spent > 0 ? `W limicie.${next}`
    : "Tyle możesz wydać każdego dnia do wypłaty."

  return (
    <div className="grid overflow-hidden rounded-3xl bg-muted lg:grid-cols-2">
      <div className="grid grid-cols-2 gap-x-4 gap-y-6 p-6 sm:p-12">
        {fields.map((f) => (
          <div key={f.id} className="flex flex-col justify-end gap-2">
            <Label htmlFor={f.id} className="text-[15px] leading-snug font-normal">{f.label}</Label>
            <div className="relative">
              <Input id={f.id} inputMode="decimal" value={v[f.id]} onChange={(e) => setV({ ...v, [f.id]: e.target.value })} className="h-13 rounded-xl bg-white pr-12 pl-4 text-lg tabular-nums md:text-lg" />
              <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-muted-foreground">{f.unit}</span>
            </div>
          </div>
        ))}
        <div className="col-span-2 pt-2">
          <div className="mb-4 flex justify-between text-[15px]"><span id="spent">Wydaję dziś</span><span className="font-semibold tabular-nums">{spent} zł</span></div>
          <Slider aria-labelledby="spent" min={0} max={300} step={5} value={[spent]} onValueChange={(x) => setSpent(Array.isArray(x) ? x[0] : (x as number))} />
        </div>
      </div>
      <div aria-live="polite" className="flex flex-col justify-center border-t p-6 py-10 sm:p-12 lg:border-t-0 lg:border-l">
        <p className="text-lg">Dziś możesz jeszcze wydać</p>
        <p className="my-2 text-[72px] leading-none font-semibold tracking-[-0.04em] tabular-nums sm:text-[104px]">{pln(Math.max(0, left))}</p>
        <p className="min-h-[3.2em] max-w-[34ch] text-lg text-muted-foreground">{message}</p>
      </div>
    </div>
  )
}
