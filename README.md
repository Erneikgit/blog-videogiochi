# Il mio blog di recensioni

Il sito si aggiorna da solo a ogni modifica, di solito in un paio di minuti.

## Pubblicare una recensione

1. Apri `MODELLO.md`, premi **Raw** e copia tutto il testo.
2. Vai nella cartella `_recensioni` e scegli **Add file > Create new file**.
3. Dai al file un nome senza spazi né accenti, che finisce in `.md`: per esempio `nome-del-gioco.md`. Diventa l'indirizzo della pagina.
4. Incolla il modello, sostituisci i testi e premi **Commit changes**.

Regole da ricordare:

- Lascia le virgolette intorno ai testi. Se dentro c'è un altro paio di virgolette, usa quelle «basse».
- La data è nel formato anno-mese-giorno. Il voto va da 1 a 10, anche con mezzi punti: `8.5`.
- Per più piattaforme o generi: `["PC", "PS5"]`. Scrivili sempre allo stesso modo, perché i filtri si riempiono da qui.

## Aggiungere una copertina

Carica l'immagine nella cartella `copertine` (**Add file > Upload files**), poi scrivi il nome esatto del file nella recensione: `copertina: "nome-del-gioco.jpg"`. Se lasci `""`, il sito disegna una copertina con il titolo.

## Cambiare nome al blog

Modifica `title` e `description` in `_config.yml`.

## Attivare il sito (solo la prima volta)

Il repository deve essere pubblico. In **Settings > Pages**, sotto **Branch**, scegli `main` e `/ (root)`, poi **Save**.
