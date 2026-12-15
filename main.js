// ========================
// REFRESH → TORNA IN CIMA ALLA PAGINA
// Al ricaricamento il browser rimetterebbe la pagina dov'era (o sulla
// sezione indicata da #... nell'indirizzo). Solo in caso di refresh
// riportiamo la pagina all'inizio; i link da opera.html verso
// index.html#opere e il tasto "indietro" continuano a funzionare come prima.
// ========================

const navigazione = performance.getEntriesByType("navigation")[0];

if (navigazione && navigazione.type === "reload") {
  history.scrollRestoration = "manual";

  // Toglie #sezione dall'indirizzo, così il browser non ci salta sopra
  if (location.hash) {
    history.replaceState(null, "", location.pathname + location.search);
  }

  window.addEventListener("load", () => {
    window.scrollTo({ top: 0, behavior: "instant" });
  });

  // Uscendo dalla pagina ripristina il comportamento normale,
  // così il tasto "indietro" riporta al punto in cui si era
  window.addEventListener("pagehide", () => {
    history.scrollRestoration = "auto";
  });
}

// ========================
// CARICAMENTO GALLERIA
// ========================

let opere = []; // dati letti da ceramiche.json, riusati quando cambia la lingua

async function caricaGalleria() {
  try {
    const response = await fetch("ceramiche.json");
    const dati = await response.json();
    opere = dati.opere;
    disegnaGalleria();
    tornaASezioneIndirizzo();
  } catch (errore) {
    console.error("Errore nel caricamento delle opere:", errore);
  }
}

// Arrivando da un link come index.html#contatti (es. "Per info contattami"
// nella pagina dell'opera) il browser salta alla sezione subito, ma poi le
// card delle opere caricate qui sopra spingono la sezione più in basso.
// Una volta disegnata la galleria riportiamo la vista sulla sezione giusta.
function tornaASezioneIndirizzo() {
  if (!location.hash) return;
  const sezione = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (sezione) sezione.scrollIntoView({ behavior: "instant", block: "start" });
}

// Crea le card nella lingua corrente (t e campoOpera arrivano da lingua.js)
function disegnaGalleria() {
  const griglia = document.getElementById("gallery-grid");
  griglia.innerHTML = "";

  opere.forEach((opera) => {
    const titolo = campoOpera(opera, "titolo");
    const materiale = campoOpera(opera, "materiale");
    const prezzo = campoOpera(opera, "prezzo");

    // Ogni card è un link alla pagina di dettaglio dell'opera
    const card = document.createElement("a");
    card.classList.add("card");
    card.href = `opera.html?opera=${slugOpera(opera)}`;

    // La prima foto dell'elenco fa da copertina
    const copertina = opera.immagini && opera.immagini.length
      ? percorsoFoto(opera.immagini[0])
      : "";

    // Etichetta solo per le opere segnate "disponibile": false nel JSON
    const etichetta = opera.disponibile === false
      ? `<span class="badge-non-disponibile">${t("opere.nonDisponibile")}</span>`
      : "";

    card.innerHTML = `
      ${etichetta}
      <img src="${copertina}" alt="${titolo}" loading="lazy" onerror="this.onerror=null; this.style.visibility='hidden'" />
      <div class="card-info">
        <h3>${titolo}</h3>
        <p>${materiale}</p>
        ${prezzo ? `<p class="prezzo">${prezzo}</p>` : ""}
      </div>
    `;

    griglia.appendChild(card);
  });
}

// ========================
// NAVIGAZIONE — EVIDENZIA SEZIONE ATTIVA
// ========================

function evidenziaNavAttiva() {
  const sezioni = document.querySelectorAll("section");
  const voci = document.querySelectorAll("nav ul a");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          voci.forEach((voce) => voce.classList.remove("attiva"));
          const voceAttiva = document.querySelector(
            `nav ul a[href="#${entry.target.id}"]`
          );
          if (voceAttiva) voceAttiva.classList.add("attiva");
        }
      });
    },
    { threshold: 0.4 }
  );

  sezioni.forEach((sezione) => observer.observe(sezione));
}

// ========================
// MODULO DI CONTATTO
// Invia il messaggio a Formspree senza lasciare la pagina e mostra
// l'esito sotto il pulsante. Se JavaScript non funziona, il modulo
// viene comunque inviato in modo classico (pagina di conferma di Formspree).
// ========================

function gestisciModuloContatti() {
  const modulo = document.getElementById("contact-form");
  if (!modulo) return;

  const pulsante = modulo.querySelector('button[type="submit"]');
  const esito = document.getElementById("form-esito");

  function mostraEsito(chiave, tipo) {
    esito.textContent = chiave ? t(chiave) : "";
    esito.dataset.chiave = chiave || "";
    esito.className = `form-esito ${tipo || ""}`;
  }

  modulo.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    pulsante.disabled = true;
    pulsante.textContent = t("form.invio");
    mostraEsito("");

    try {
      const risposta = await fetch(modulo.action, {
        method: "POST",
        body: new FormData(modulo),
        headers: { Accept: "application/json" },
      });
      if (!risposta.ok) throw new Error(`Formspree ha risposto ${risposta.status}`);
      modulo.reset();
      mostraEsito("form.ok", "ok");
    } catch (errore) {
      console.error("Errore nell'invio del modulo:", errore);
      mostraEsito("form.errore", "errore");
    } finally {
      pulsante.disabled = false;
      pulsante.textContent = t("form.invia");
    }
  });

  // Se si cambia lingua, traduce anche l'eventuale messaggio di esito
  document.addEventListener("linguacambiata", () => {
    if (esito.dataset.chiave) esito.textContent = t(esito.dataset.chiave);
  });
}

// ========================
// CHI SONO — "LEGGI TUTTO"
// Dal terzo paragrafo il testo è compresso e sfumato; il pulsante
// lo apre (e lo richiude). Il testo del pulsante si traduce da solo
// perché cambiamo la sua chiave data-i18n.
// ========================

function gestisciLeggiTutto() {
  const altro = document.getElementById("chi-sono-altro");
  const pulsante = document.querySelector(".leggi-tutto");
  if (!altro || !pulsante) return;

  altro.classList.add("comprimibile");
  pulsante.hidden = false;

  function imposta(aperto) {
    // Per l'animazione serve l'altezza reale del testo, anche in chiusura
    altro.style.maxHeight = `${altro.scrollHeight}px`;
    if (!aperto) {
      altro.offsetHeight; // fa registrare al browser l'altezza di partenza
      altro.style.maxHeight = "";
    }
    altro.classList.toggle("aperto", aperto);
    pulsante.setAttribute("aria-expanded", aperto);
    pulsante.dataset.i18n = aperto ? "chiSono.riduci" : "chiSono.leggiTutto";
    pulsante.textContent = t(pulsante.dataset.i18n);
  }

  pulsante.addEventListener("click", () => {
    const apri = !altro.classList.contains("aperto");
    imposta(apri);
    // Richiudendo, riporta la vista all'inizio della sezione
    if (!apri) document.getElementById("chi-sono").scrollIntoView({ behavior: "smooth" });
  });

  // Ad animazione finita, se aperto, niente limite di altezza
  // (così il testo non viene tagliato se cambia la lingua o la larghezza)
  altro.addEventListener("transitionend", () => {
    if (altro.classList.contains("aperto")) altro.style.maxHeight = "none";
  });
}

// ========================
// AVVIO
// ========================

document.addEventListener("DOMContentLoaded", () => {
  gestisciLeggiTutto();
  caricaGalleria();
  evidenziaNavAttiva();
  gestisciModuloContatti();
});

document.addEventListener("linguacambiata", disegnaGalleria);
