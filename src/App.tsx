import { useState, type ReactNode } from "react"
import { Check } from "lucide-react"
import { cn } from "cn"
import { Calculator } from "@/components/calculator"
import { BillsWindow, Phone } from "@/components/product"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { brakujace, config } from "@/config"

const faq = [
  ["Czego potrzebuję?", "Darmowego konta Google. Na telefonie przyda się też bezpłatna aplikacja Arkusze Google."],
  ["Czy arkusz łączy się z moim bankiem?", "Nie. Wydatki wpisujesz samodzielnie i nigdzie nie podajesz danych do logowania w banku."],
  ["Kto widzi moje dane?", "Pracujesz na własnej kopii na swoim koncie Google. Widzisz ją Ty i osoby, którym ją udostępnisz."],
  ["Czy możemy używać go we dwoje?", "Tak. Udostępnij swoją kopię drugiej osobie, a oboje będziecie dopisywać wydatki w tym samym arkuszu."],
  ["Nie dostaję wypłaty co miesiąc. Czy to zadziała?", "Tak. Wpisz datę, do której pieniądze mają wystarczyć. Jeden okres może mieć najwyżej 35 dni."],
  ["Czy to porada finansowa?", "Nie. To narzędzie do planowania codziennych wydatków."],
]

const included = [
  "Pusty arkusz do skopiowania na swoje konto Google",
  "Drugi arkusz z przykładowymi danymi",
  "Lista rachunków z terminami, także do druku",
  "10 kategorii wydatków z własnymi nazwami",
  "Instrukcja krok po kroku w arkuszu",
]

const pill = "h-12 rounded-full px-7 text-[17px] font-medium"
const h2 = "text-[34px] leading-[1.08] font-semibold tracking-[-0.025em] sm:text-[52px]"
const wrap = "mx-auto w-full max-w-[1080px] px-5"

function Buy({ children, className, onMissing }: { children: ReactNode; className?: string; onMissing?: () => void }) {
  return (
    <a href={config.linkDoPlatnosci || "#kup"} onClick={config.linkDoPlatnosci ? undefined : onMissing} className={cn(buttonVariants(), pill, className)}>{children}</a>
  )
}

function FooterLink({ label, href }: { label: string; href: string }) {
  return href ? <a href={href} className="hover:underline">{label}</a> : <span>{label}</span>
}

export default function App() {
  const [missing, setMissing] = useState(false)
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-black/5 bg-white/85 backdrop-blur-xl">
        <div className={cn(wrap, "flex h-14 items-center justify-between")}>
          <a href="#top" className="font-semibold tracking-tight">Do wypłaty</a>
          <nav className="flex items-center gap-7 text-[14px]">
            <a href="#kalkulator" className="hidden hover:underline sm:block">Kalkulator</a>
            <a href="#pytania" className="hidden hover:underline sm:block">Pytania</a>
            <a href="#kup" className={cn(buttonVariants(), "h-9 rounded-full px-4 text-[14px]")}>Kup</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="overflow-hidden bg-muted pt-16 text-center sm:pt-24">
          <div className={wrap}>
            <h1 className="mx-auto max-w-[13ch] text-[46px] leading-[1.04] font-semibold tracking-[-0.035em] sm:text-[80px]">Wiesz, ile możesz dziś wydać.</h1>
            <p className="mx-auto mt-6 max-w-[36ch] text-[19px] leading-snug text-muted-foreground sm:text-[23px]">Arkusz do Google Sheets, dzięki któremu łatwiej rozłożysz pieniądze do następnej wypłaty.</p>
            <div className="mt-8 flex flex-col items-center gap-3">
              <Buy>Kup za {config.cena}</Buy>
              <p className="text-[15px] text-muted-foreground">Płacisz raz. Bez abonamentu.</p>
            </div>
          </div>
          <div role="img" aria-label="Arkusz Do wypłaty na telefonie i komputerze: dziś możesz jeszcze wydać 48 zł" className="relative mx-auto mt-14 h-[440px] max-w-[980px] sm:mt-20 sm:h-[500px]">
            <BillsWindow className="absolute top-0 left-5 hidden w-[760px] text-left md:block" />
            <Phone className="absolute top-0 left-1/2 -translate-x-1/2 text-left md:top-8 md:right-5 md:left-auto md:translate-x-0" />
          </div>
        </section>

        <section className={cn(wrap, "grid items-center gap-12 py-24 sm:py-36 lg:grid-cols-2 lg:gap-20")}>
          <div>
            <h2 className={h2}><span className="block">Na koncie 2503 zł.</span><span className="block">Na dziś 48 zł.</span></h2>
            <p className="mt-6 max-w-[44ch] text-[19px] text-muted-foreground">Część pieniędzy na koncie jest już zajęta: przyjdą rachunki, coś chcesz odłożyć. Arkusz to odejmuje, a resztę dzieli na dni do wypłaty.</p>
          </div>
          <dl className="text-[17px] sm:text-[19px]">
            {[["Na koncie", "2 503,41 zł"], ["Rachunki do zapłacenia", "-495,00 zł"], ["Oszczędności i zapas", "-450,00 zł"]].map(([a, b]) => (
              <div key={a} className="flex justify-between gap-4 border-b py-4"><dt>{a}</dt><dd className="tabular-nums">{b}</dd></div>
            ))}
            <div className="flex justify-between gap-4 py-4 font-semibold"><dt>Do wydania przez 22 dni</dt><dd className="tabular-nums">1 558,41 zł</dd></div>
            <p className="text-[15px] text-muted-foreground">Przykład. Dziś wydano już 23,60 zł, dlatego na resztę dnia zostaje 48 zł.</p>
          </dl>
        </section>

        <section id="kalkulator" className={cn(wrap, "pb-24 sm:pb-36")}>
          <h2 className={cn(h2, "mb-10 text-center sm:mb-14")}>Sprawdź na swoich kwotach.</h2>
          <Calculator />
          <p className="mt-4 text-center text-[15px] text-muted-foreground">Kalkulator działa w Twojej przeglądarce. Nie zapisujemy wpisanych kwot.</p>
        </section>

        <section className="bg-muted py-24 sm:py-36">
          <div className={wrap}>
            <h2 className={cn(h2, "max-w-[16ch]")}>Kilka minut po wypłacie. Chwila po zakupach.</h2>
            <div className="mt-14 grid gap-10 md:grid-cols-3">
              {[
                ["Wpisz wypłatę i rachunki", "Listę rachunków tworzysz raz. Przy kolejnej wypłacie aktualizujesz daty i kwoty."],
                ["Dopisuj zakupy", "Data, kwota i kategoria. Wystarczy telefon i aplikacja Arkusze Google."],
                ["Patrz na jedną liczbę", "Wydasz za dużo? Arkusz od razu pokaże nowy limit na kolejne dni."],
              ].map(([t, d]) => (
                <div key={t}><h3 className="text-[21px] font-semibold tracking-tight">{t}</h3><p className="mt-2 text-muted-foreground">{d}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className={cn(wrap, "py-24 text-center sm:py-36")}>
          <h2 className={cn(h2, "mx-auto max-w-[17ch]")}>Twoje finanse zostają na Twoim koncie.</h2>
          <p className="mx-auto mt-6 max-w-[52ch] text-[19px] text-muted-foreground">Arkusz nie łączy się z bankiem i nie prosi o hasła. Pracujesz na własnej kopii w Google i decydujesz, komu ją udostępnić.</p>
        </section>

        <section id="kup" className={cn(wrap, "pb-24 sm:pb-36")}>
          <Card className="rounded-3xl bg-muted py-0 text-[17px] ring-0">
            <CardContent className="grid gap-10 p-7 sm:p-14 lg:grid-cols-2 lg:gap-20">
              <div>
                <h2 className={h2}>Do wypłaty</h2>
                <p className="mt-4 text-[28px] font-semibold tracking-tight">{config.cena}</p>
                <p className="mt-1 text-muted-foreground">Jednorazowa płatność.</p>
                <Buy className="mt-8 w-full sm:w-auto" onMissing={() => setMissing(true)}>Kup arkusz</Buy>
                <p role="status" className="mt-4 text-[15px] text-muted-foreground">{missing ? "Płatność nie jest jeszcze podłączona." : "Linki do arkuszy dostaniesz e-mailem."}</p>
              </div>
              <ul className="space-y-4 self-center">
                {included.map((x) => <li key={x} className="flex gap-3"><Check aria-hidden className="mt-1 size-[18px] shrink-0 text-brand" />{x}</li>)}
              </ul>
            </CardContent>
          </Card>
        </section>

        <section id="pytania" className="mx-auto w-full max-w-[760px] px-5 pb-24 sm:pb-36">
          <h2 className={cn(h2, "mb-8")}>Pytania</h2>
          <Accordion>
            {faq.map(([q, a]) => (
              <AccordionItem key={q} value={q}>
                <AccordionTrigger className="items-center py-5 text-[19px] hover:no-underline">{q}</AccordionTrigger>
                <AccordionContent className="pb-6 text-[17px] text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </main>

      <footer className="border-t py-8 text-[14px] text-muted-foreground">
        <div className={cn(wrap, "flex flex-col justify-between gap-4 sm:flex-row")}>
          <p>{config.sprzedawca || "Dane sprzedawcy"}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <FooterLink label="Regulamin i zwroty" href={config.regulamin} />
            <FooterLink label="Polityka prywatności" href={config.politykaPrywatnosci} />
            <FooterLink label={config.email || "Kontakt"} href={config.email && `mailto:${config.email}`} />
          </div>
        </div>
        {brakujace.length > 0 && <p className={cn(wrap, "mt-4")}>Wersja robocza. Do uzupełnienia: {brakujace.join(", ")}.</p>}
      </footer>
    </>
  )
}
