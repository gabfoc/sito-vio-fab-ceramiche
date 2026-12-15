// ========================
// GESTIONE LINGUA (italiano / inglese)
// - I testi fissi delle pagine hanno l'attributo data-i18n="chiave"
//   (o data-i18n-placeholder per i campi del modulo)
// - I testi delle opere in inglese stanno in ceramiche.json, dentro "en"
// - La lingua scelta viene ricordata tra pagine e visite
// Per aggiungere una lingua: nuovo blocco in TRADUZIONI + pulsante nel menu
// ========================

const LINGUA_PRINCIPALE = "it";

const TRADUZIONI = {
  it: {
    "nav.home": "Home",
    "nav.chiSono": "Chi sono",
    "nav.opere": "Opere",
    "nav.contatti": "Contatti",

    "hero.sottotitolo": "Ceramiche artigianali realizzate a mano",

    "chiSono.titolo": "Chi sono",
    "chiSono.p1":
      "Mi chiamo Viola Fabiani e sono una ceramista. Attraverso la lavorazione dell’argilla al tornio ho trovato un modo di esprimere la mia creatività, dando forma a un percorso fatto di ricerca, sperimentazione e manualità.",
    "chiSono.p2":
      "Il mio percorso artistico ha avuto inizio nel campo del videomaking, una formazione che nel tempo ha lasciato spazio a un’esigenza diversa: quella di lavorare direttamente con la materia, attraverso le mani e il corpo.",
    "chiSono.p3":
      "Questo desiderio mi ha portata a trasferirmi a Faenza, dove ho intrapreso un percorso di formazione in ambito ceramico, approfondendo le tecniche di lavorazione dell’argilla, in particolare al tornio.",
    "chiSono.p4":
      "Successivamente ho lavorato presso un laboratorio specializzato nel restauro della ceramica, dove ho maturato esperienza nel restauro conservativo e mimetico di manufatti antichi e contemporanei.",
    "chiSono.p5":
      "La mia ricerca parte dalla forma: attraverso il tornio studio volumi, proporzioni ed equilibrio, cercando un dialogo tra essenzialità e carattere. La definizione della forma rappresenta il primo momento del mio processo creativo, mentre il colore e gli smalti intervengono successivamente, come strumenti per valorizzare la superficie e completare l’identità di ogni pezzo.",
    "chiSono.p6":
      "Le mie opere sono realizzate prevalentemente in maiolica, attraverso tecniche di lavorazione e decorazione a bassa temperatura.",
    "chiSono.p7":
      "Decidere di dedicarmi alla ceramica è stato un modo per distinguermi in una società che sembra sempre più focalizzata sulla velocità, sull’efficienza e sull’apparenza, piuttosto che su ciò che sta dietro le cose: il lavoro, la cura, la storia e il significato. Per me, la ceramica è un modo per rallentare, per dare valore al tempo e all’attenzione dedicata a ogni singolo pezzo. In un’epoca in cui tutto sembra scorrere troppo in fretta, io ho scelto di fermarmi, di mettere il cuore in quello che faccio e di lasciare che le mie creazioni parlassero al posto mio.",
    "chiSono.p8":
      "I nomi che scelgo per le mie opere non sono casuali. Ognuna porta il nome di una persona che ha accompagnato, sostenuto o contribuito al mio percorso, rendendo possibile la realizzazione di quello che per me era un sogno: fare ceramica. Dare alle mie opere questi nomi è anche un piccolo modo per ringraziare tutte le persone che mi hanno aiutata e che, in modi diversi, hanno fatto parte di questo percorso.",

    "chiSono.leggiTutto": "Leggi tutto",
    "chiSono.riduci": "Riduci",

    "opere.titolo": "Opere",
    "opere.nonDisponibile": "Non disponibile",

    "contatti.titolo": "Contatti",
    "contatti.telefono": "Telefono:",
    "form.nome": "Il tuo nome",
    "form.email": "La tua email",
    "form.messaggio": "Il tuo messaggio",
    "form.invia": "Invia",
    "form.invio": "Invio in corso…",
    "form.ok": "Grazie! Il messaggio è stato inviato, ti risponderò al più presto.",
    "form.errore": "Non è stato possibile inviare il messaggio. Riprova oppure scrivimi direttamente via email.",

    "footer.diritti": "© 2026 Viola Fabiani — tutti i diritti riservati",

    "opera.tutte": "← Tutte le opere",
    "opera.contattami": "Per info contattami",
    "opera.nonTrovata": "Opera non trovata",
    "opera.foto": "foto",
  },

  en: {
    "nav.home": "Home",
    "nav.chiSono": "About",
    "nav.opere": "Works",
    "nav.contatti": "Contact",

    "hero.sottotitolo": "Handmade artisan ceramics",

    "chiSono.titolo": "About me",
    "chiSono.p1":
      "My name is Viola Fabiani and I am a ceramicist. Working clay on the potter’s wheel, I found a way to express my creativity, shaping a path made of research, experimentation and craftsmanship.",
    "chiSono.p2":
      "My artistic journey began in videomaking, a background that over time gave way to a different need: to work directly with the material, through my hands and my body.",
    "chiSono.p3":
      "This desire led me to move to Faenza, where I trained in ceramics, deepening my knowledge of clay-working techniques, especially on the wheel.",
    "chiSono.p4":
      "I then worked in a workshop specialising in ceramic restoration, where I gained experience in the conservative and mimetic restoration of antique and contemporary pieces.",
    "chiSono.p5":
      "My research starts from form: on the wheel I study volume, proportion and balance, seeking a dialogue between essentiality and character. Defining the form is the first moment of my creative process, while colour and glazes come later, as tools to enhance the surface and complete the identity of each piece.",
    "chiSono.p6":
      "My works are made mainly in majolica, using low-temperature shaping and decoration techniques.",
    "chiSono.p7":
      "Choosing to devote myself to ceramics was a way to stand apart in a society that seems ever more focused on speed, efficiency and appearance, rather than on what lies behind things: the work, the care, the history and the meaning. For me, ceramics is a way to slow down, to give value to time and to the attention devoted to every single piece. In an age when everything seems to rush by too fast, I chose to stop, to put my heart into what I do and to let my creations speak for me.",
    "chiSono.p8":
      "The names I choose for my works are not random. Each one bears the name of a person who has accompanied, supported or contributed to my journey, making possible what was a dream for me: making ceramics. Giving my works these names is also a small way of thanking all the people who have helped me and who, in different ways, have been part of this journey.",

    "chiSono.leggiTutto": "Read more",
    "chiSono.riduci": "Show less",

    "opere.titolo": "Works",
    "opere.nonDisponibile": "Not available",

    "contatti.titolo": "Contact",
    "contatti.telefono": "Phone:",
    "form.nome": "Your name",
    "form.email": "Your email",
    "form.messaggio": "Your message",
    "form.invia": "Send",
    "form.invio": "Sending…",
    "form.ok": "Thank you! Your message has been sent, I'll get back to you soon.",
    "form.errore": "Your message could not be sent. Please try again or email me directly.",

    "footer.diritti": "© 2026 Viola Fabiani — all rights reserved",

    "opera.tutte": "← All works",
    "opera.contattami": "Contact me for info",
    "opera.nonTrovata": "Work not found",
    "opera.foto": "photo",
  },
};

function linguaCorrente() {
  const salvata = localStorage.getItem("lingua");
  return TRADUZIONI[salvata] ? salvata : LINGUA_PRINCIPALE;
}

// Testo fisso tradotto (se manca in inglese usa l'italiano)
function t(chiave) {
  return TRADUZIONI[linguaCorrente()][chiave] ?? TRADUZIONI[LINGUA_PRINCIPALE][chiave] ?? chiave;
}

// Campo di un'opera nella lingua corrente, es. campoOpera(opera, "descrizione")
// Se la traduzione manca nel JSON mostra il testo italiano
function campoOpera(opera, campo) {
  const lingua = linguaCorrente();
  if (lingua !== LINGUA_PRINCIPALE && opera[lingua] && opera[lingua][campo]) {
    return opera[lingua][campo];
  }
  return opera[campo];
}

// ========================
// FUNZIONI COMUNI PER LE OPERE (usate da main.js e opera.js)
// ========================

// Identificativo dell'opera nell'indirizzo, ricavato dal titolo italiano:
// "Vaso della Sera" → "vaso-della-sera"  (opera.html?opera=vaso-della-sera)
function slugOpera(opera) {
  return String(opera.titolo || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // toglie gli accenti
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Percorso di una foto utilizzabile nella pagina.
// Pages CMS salva i percorsi come "/img/opere/foto.jpg": togliamo la "/"
// iniziale così funzionano anche quando il sito è in una sottocartella
// (es. gabfoc.github.io/sito-vio-fab-ceramiche/).
function percorsoFoto(src) {
  return encodeURI(String(src || "").replace(/^\/+/, ""));
}

function applicaTraduzioni() {
  const lingua = linguaCorrente();
  document.documentElement.lang = lingua;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });

  // Evidenzia la lingua attiva nel selettore
  document.querySelectorAll(".lingua-switch button").forEach((btn) => {
    const attivo = btn.dataset.lingua === lingua;
    btn.classList.toggle("attiva", attivo);
    btn.setAttribute("aria-pressed", attivo);
  });
}

function impostaLingua(lingua) {
  localStorage.setItem("lingua", lingua);
  applicaTraduzioni();
  // Avvisa main.js / opera.js di ridisegnare i contenuti delle opere
  document.dispatchEvent(new CustomEvent("linguacambiata"));
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".lingua-switch button").forEach((btn) => {
    btn.addEventListener("click", () => impostaLingua(btn.dataset.lingua));
  });
  applicaTraduzioni();
});
