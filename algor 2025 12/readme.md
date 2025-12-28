# Testování a volba postupu – JavaScript

## A) Součet kladných čísel

Funkce `sumPositive` vrací součet všech kladných čísel v poli.
Nula a nečíselné hodnoty se ignorují.

### Testovací případy
- prázdné pole
- pouze záporná čísla
- smíšené hodnoty
- velká čísla
- delší pole

Všechny testy vypisují vstup, očekávaný výsledek, skutečný výsledek a stav OK/FAIL.

---

## B) Odstranění duplicit – porovnání

### Použité varianty
1. Kontrola pomocí `includes`
2. Použití datové struktury `Set`

### Naměřené časy (orientační)

| Velikost vstupu | List (includes) | Set |
|-----------------|-----------------|-----|
| ~1 000 prvků    | pomalejší       | rychlejší |
| ~50 000 prvků   | výrazně pomalé  | velmi rychlé |

---

## C) Mini-report

Pro odstranění duplicit bych v praxi vždy použil variantu se `Set`,
protože má výrazně lepší výkon u větších vstupů a kód je zároveň kratší
a přehlednější.

U funkce pro součet kladných čísel jsem přidal kontrolu, zda je vstup pole,
a ignorování nečíselných hodnot. Správnost jsem ověřil pomocí pěti testů,
které nyní všechny končí výsledkem „OK“.

---

## Spuštění
Projekt lze spustit otevřením `index.html` v prohlížeči a sledováním výstupu v konzoli.

Součástí repozitáře je screenshot konzole s ukázkou proběhlých testů.
