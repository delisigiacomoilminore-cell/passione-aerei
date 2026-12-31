# Passione aerei — sito

Sito del canale WhatsApp **Passione aerei**: ogni giorno un aereo diverso,
con nome enorme in home, aereo visto da davanti con la luce del ruotino
anteriore accesa, animazione di decollo scorrendo la pagina e scheda tecnica
da leggere. Pulsante **Vedi gli altri contenuti** per l'archivio di tutti i post.

Canale WhatsApp: https://whatsapp.com/channel/0029VbAjCcR7DAX7SwuDOu0A

## Come funziona

- **Banca di 730 aerei** in `data.js`: uno al giorno per due anni a partire dal
  31 dicembre 2026 (Tupolev Tu-144), poi ricomincia dal primo.
  L'aereo del giorno si sceglie automaticamente in base alla data.
- **25 dicembre**: aereo del giorno speciale, la slitta di Babbo Natale.
- **31 dicembre**: countdown a mezzanotte di Capodanno (sparisce il 1° gennaio).
- **Archivio** (`ARCHIVIO` in `data.js`): aerei del giorno passati, emergenze
  e curiosità, filtrabili per categoria.

## Aggiornamento quotidiano

Ogni mattina Muse:
1. genera la foto frontale dell'aereo del giorno e la salva in
   `images/<slug-aereo>.jpg` (es. `images/tupolev-tu-144.jpg`);
   se la foto manca, la home mostra l'illustrazione integrata;
2. completa scheda tecnica e report dell'aereo in `data.js`;
3. aggiunge eventuali emergenze/curiosità all'archivio;
4. carica le modifiche in questo repository.

## Palette

- Nero asfalto `#0B0C0E`
- Grigio nebbia `#CDD2D5`
- Giallo fanale `#FFD21F`

Contenuti realizzati con l'aiuto di un'intelligenza artificiale.
Repository privato: non pubblicato finché Giacomo non dice di pubblicarlo
(GitHub Pages non attivo).
