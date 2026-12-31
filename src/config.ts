/** UZUPEŁNIJ PRZED PUBLIKACJĄ, potem uruchom: npm run build */
export const config = {
  cena: "39 zł",
  linkDoPlatnosci: "",
  sprzedawca: "",
  email: "",
  regulamin: "",
  politykaPrywatnosci: "",
}

const nazwy = {
  linkDoPlatnosci: "link do płatności",
  sprzedawca: "dane sprzedawcy",
  email: "e-mail",
  regulamin: "regulamin",
  politykaPrywatnosci: "polityka prywatności",
} as const

export const brakujace = (Object.keys(nazwy) as (keyof typeof nazwy)[])
  .filter((k) => !config[k])
  .map((k) => nazwy[k])
