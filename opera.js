// ========================
// PAGINA DETTAGLIO OPERA
// Legge l'opera dall'indirizzo (opera.html?opera=vaso-1) e la mostra
// t, campoOpera, slugOpera e percorsoFoto arrivano da lingua.js
// ========================

let operaCorrente = null; // riusata quando cambia la lingua

async function caricaOpera() {
  const parametri = new URLSearchParams(window.location.search);
  const slug = parametri.get("opera");
  const vecchioId = Number(parametri.get("id")); // vecchi link opera.html?id=1

  try {
    const response = await fetch("ceramiche.json");
    const dati = await response.json();
    operaCorrente = slug
      ? dati.opere.find((o) => slugOpera(o) === slug) || null
      : dati.opere[vecchioId - 1] || null;

    if (!operaCorrente) {
      document.querySelector(".dettaglio-foto").style.display = "none";
      document.querySelector(".dettaglio-info .bottone").style.display = "none";
    } else {
      mostraFoto(operaCorrente);
    }
    mostraTesti();
  } catch (errore) {
    console.error("Errore nel caricamento dell'opera:", errore);
  }
}

// Testi dell'opera nella lingua corrente
function mostraTesti() {
  const titoloEl = document.getElementById("opera-titolo");

  if (!operaCorrente) {
    titoloEl.textContent = t("opera.nonTrovata");
    // Pagina di un'opera inesistente o tolta: Google non deve mostrarla
    if (!document.querySelector('meta[name="robots"]')) {
      document.head.insertAdjacentHTML("beforeend", '<meta name="robots" content="noindex" />');
    }
    return;
  }

  const titolo = campoOpera(operaCorrente, "titolo");
  document.title = `${titolo} — Viola Fabiani Ceramiche`;
  titoloEl.textContent = titolo;
  document.getElementById("opera-materiale").textContent = campoOpera(operaCorrente, "materiale") || "";
  document.getElementById("opera-descrizione").textContent = campoOpera(operaCorrente, "descrizione") || "";
  document.getElementById("opera-prezzo").textContent = campoOpera(operaCorrente, "prezzo") || "";

  aggiornaMetaGoogle(titolo);

  // Testi alternativi delle foto
  document.getElementById("foto-principale").alt = titolo;
  document.querySelectorAll("#miniature img").forEach((mini, i) => {
    mini.alt = `${titolo} — ${t("opera.foto")} ${i + 1}`;
  });
}

// Descrizione e indirizzo "ufficiale" della pagina per Google:
// ogni opera ha la sua descrizione (le prime ~155 lettere del testo)
// e un unico indirizzo, anche se ci si arriva da un vecchio link ?id=
function aggiornaMetaGoogle(titolo) {
  const testo = [campoOpera(operaCorrente, "materiale"), campoOpera(operaCorrente, "descrizione")]
    .filter(Boolean)
    .join(". ")
    .replace(/\s+/g, " ")
    .trim();
  const descrizione = testo.length > 155 ? `${testo.slice(0, 152).replace(/\s+\S*$/, "")}…` : testo;
  const indirizzo = `https://violafabianiceramiche.com/opera.html?opera=${slugOpera(operaCorrente)}`;

  const imposta = (selettore, attributo, valore) => {
    const el = document.querySelector(selettore);
    if (el && valore) el.setAttribute(attributo, valore);
  };
  imposta('meta[name="description"]', "content", descrizione);
  imposta('meta[property="og:description"]', "content", descrizione);
  imposta('meta[property="og:title"]', "content", document.title);
  imposta('link[rel="canonical"]', "href", indirizzo);
  const foto = (operaCorrente.immagini || [])[0];
  if (foto) imposta('meta[property="og:image"]', "content", new URL(percorsoFoto(foto), indirizzo).href);
}

// Foto grande + miniature cliccabili per cambiarla
function mostraFoto(opera) {
  const principale = document.getElementById("foto-principale");
  const contenitore = document.getElementById("miniature");
  const immagini = (opera.immagini || []).map(percorsoFoto);

  if (!immagini.length) return;

  principale.src = immagini[0];

  // Con una sola foto non servono le miniature
  if (immagini.length < 2) return;

  immagini.forEach((src, i) => {
    const mini = document.createElement("img");
    mini.src = src;
    mini.loading = "lazy";
    if (i === 0) mini.classList.add("selezionata");

    mini.addEventListener("click", () => {
      principale.src = src;
      contenitore.querySelectorAll("img").forEach((m) => m.classList.remove("selezionata"));
      mini.classList.add("selezionata");
    });

    contenitore.appendChild(mini);
  });
}

document.addEventListener("DOMContentLoaded", caricaOpera);
document.addEventListener("linguacambiata", mostraTesti);
