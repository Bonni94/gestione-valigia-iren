GESTIONE VALIGIA IRENE — V19 build per hosting

PUBBLICAZIONE RAPIDA (Cloudflare Pages, GitHub)
1. Crea una repository GitHub (es. gestione-valigia-irene).
2. Carica nella root i file: index.html, app.js, style.css, manifest.json, sw.js.
3. Cloudflare Dashboard > Workers & Pages > Create > Pages > Connect to Git.
4. Seleziona la repository.
5. Build settings: Framework preset = None; Build command = (vuoto); Build output directory = / (root).
6. Save and Deploy. Cloudflare fornirà il link *.pages.dev.

NESSUN DATABASE NECESSARIO PER QUESTA BUILD
Questa build salva dati e viaggi nel localStorage del browser/dispositivo. Non richiede DB, API keys, backend o secret. Backup/restore JSON è disponibile nell'app.
Nota importante: dati non sincronizzati fra dispositivi/browser. Per sincronizzazione multi-device, login e backup server-side sarà necessario aggiungere un backend/database (es. Supabase) in una fase successiva.

PROVA LOCALE
Da questa cartella: python -m http.server 8000 e apri http://localhost:8000.

PWA
Servizio worker e manifest inclusi. Installazione PWA supportata da browser compatibili dopo pubblicazione HTTPS.
