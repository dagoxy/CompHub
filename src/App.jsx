import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
} from "react-router-dom";
import "./App.css";

const players = [
  { name: "Dagoxyy", pr: 4200, ruolo: "IGL", input: "Mouse & Keyboard", piattaforma: "PC", eta: 17 },
  { name: "MarcoFN", pr: 3100, ruolo: "Fragger", input: "Controller", piattaforma: "PS5", eta: 16 },
  { name: "LucaFN", pr: 2700, ruolo: "Entrambi", input: "Controller", piattaforma: "PS4", eta: 18 },
];
const articles = [
  {
    slug: "belusi-zangi-split",
    category: "Rumors",
    title: "Belusi e Zangi si sono splittati?",
    preview:
      "Dopo il Summit di Düsseldorf e alcune performance poco convincenti, la duo italiana potrebbe essersi separata.",
    body: `A quanto pare, dopo molto tempo insieme, gli unici due player italiani che erano riusciti a qualificarsi al Summit di Düsseldorf a fine maggio, conquistando anche l'accesso alle Finals e chiudendo con una top 29, si sarebbero splittati in seguito alle ultime performance poco convincenti in tornei come Performance Cup e Division Cup.

Secondo alcuni rumors, lo split sarebbe stato causato da una presunta mancanza di practice costante da parte di Belusi, circostanza che avrebbe spinto Zangi a cercare un nuovo duo.

La scelta sembrava aver dato subito i suoi frutti. Dopo aver fatto duo con Trooly, infatti, Zangi è riuscito a vincere un game delle Performance Cup Finals Reload, portando a casa 400 dollari a testa.

Purtroppo, però, anche questa esperienza è durata poco. A distanza di pochi giorni dal torneo, i due si sarebbero splittati e, al momento, entrambi i player italiani risultano LFD.`,
  },
  {
    slug: "myke-nuova-duo",
    category: "Scena italiana",
    title: "Myke ha scelto una nuova duo da coachare per le FNCS?",
    preview:
      "Bana e Yaxzy stanno facendo duo dopo alcune custom coachate da Myke.",
    body: `In questa pausa di circa due settimane prima dell'inizio delle FNCS, Myke ha iniziato a coachare una nuova duo di upcomer italiani: Bana e Yaxzy.

I due si erano precedentemente splittati dopo essersi qualificati a due Div Finals e a una Performance Cup, per poi tornare a giocare insieme lunedì grazie ai consigli e alle custom coachate da Myke.

Al momento il coach non si è ancora espresso ufficialmente sul loro percorso, ma i risultati ottenuti nelle custom fanno ben sperare. La duo sta infatti dimostrando un grande potenziale, riuscendo a raggiungere praticamente sempre l'endgame.

Bana e Yaxzy hanno inoltre disputato la Solary Cup, qualificandosi alle semifinals e sfiorando l'accesso alle Finals per pochi punti.

Si tratta di una duo molto promettente, ma sarà il loro rendimento nelle prossime FNCS a confermare se potranno davvero competere ai massimi livelli.`,
  },
  {
    slug: "nuovo-movement",
    category: "Gameplay",
    title: "Nuovo movement aggiunto in competitive?",
    preview:
      "Le nuove pietre stanno già dividendo la community competitiva.",
    body: `Negli ultimi giorni è stato introdotto in ranked, nei tornei e nelle custom un nuovo movement che sta già facendo discutere gran parte della community competitiva.

Si tratta di speciali pietre che, una volta utilizzate, garantiscono tre dash. Questi possono essere sfruttati sia durante le rotation, sia per rompere rapidamente le build avversarie. Utilizzando tutti e tre i dash consecutivamente, il player riceve inoltre una forte spinta verso l'alto, utile sia per riposizionarsi sia per uscire da situazioni complicate.

Come spesso accade con le novità introdotte nel competitivo, i pareri sono piuttosto contrastanti. Alcuni pro player ritengono che questo nuovo oggetto sia estremamente forte e consigliano di utilizzarlo soprattutto per keyare, mentre altri preferiscono continuare a occupare uno slot con 6 Shockwave e uno con 6 Pietre, così da avere due opzioni di movement differenti.

Sarà il tempo a dire se questo nuovo oggetto riuscirà davvero a cambiare il meta competitivo oppure se resterà soltanto una scelta situazionale nelle lobby di alto livello.`,
  },
];
function Navbar({ onLoginClick }) {
  return (
    <nav className="navbar">
      <h2>
        <span className="logoWhite">Comp</span>
        <span className="logoPurple">Hub</span>
      </h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/duo">Trova Duo</Link>
        <Link to="/news">News</Link>
        <Link to="/competitive">Competitive</Link>
        <button onClick={onLoginClick}>Login</button>
      </div>
    </nav>
  );
}

function Home() {
  return (
    <>
      <section className="hero">
        <p>Competitive Fortnite Italia</p>
        <h1>Trova il tuo duo competitivo.</h1>
        <p>Filtra per PR, ruolo, input, piattaforma ed età.</p>
        <Link to="/duo">
          <button>Trova Duo</button>
        </Link>
      </section>

      <section className="newsPreview">
        <h2 style={{ color:"#a855f7" }}>Notizia del giorno</h2>
        <h3 style={{ color:"white" }}>
  Belusi si splitta?
</h3>
        <p>Rumors e movimenti nel competitive italiano.</p>
      </section>
    </>
  );
}

function DuoPage() {
  const [input, setInput] = useState("Tutti");
  const [ruolo, setRuolo] = useState("Tutti");
  const [piattaforma, setPiattaforma] = useState("Tutti");
  const [search, setSearch] = useState("");

  const filteredPlayers = players.filter((player) => {
    return (
      (input === "Tutti" || player.input === input) &&
      (ruolo === "Tutti" || player.ruolo === ruolo) &&
      (piattaforma === "Tutti" || player.piattaforma === piattaforma) &&
      player.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <>
      <section className="filters">
        <input
          className="searchBar"
          type="text"
          placeholder="🔍 Cerca un giocatore..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <Dropdown label="Ruolo" emoji="🎯" value={ruolo} options={["IGL", "Fragger", "Entrambi"]} onChange={setRuolo} />
        <Dropdown label="Input" emoji="🎮" value={input} options={["Mouse & Keyboard", "Controller"]} onChange={setInput} />
        <Dropdown label="Piattaforma" emoji="💻" value={piattaforma} options={["PC", "PS5", "PS4"]} onChange={setPiattaforma} />
      </section>

      <section className="players">
        {filteredPlayers.map((player) => (
          <Link to={`/player/${player.name}`} className="card" key={player.name}>
            <div className="cardTop">
              <h2>{player.name}</h2>
              <span className="online">● Online</span>
            </div>

            <p><strong>PR:</strong> {player.pr}</p>
            <p><strong>Ruolo:</strong> {player.ruolo}</p>
            <p><strong>Input:</strong> {player.input}</p>
            <p><strong>Piattaforma:</strong> {player.piattaforma}</p>
            <p><strong>Età:</strong> {player.eta}</p>

            <button>Contatta</button>
          </Link>
        ))}
      </section>
    </>
  );
}

function NewsPage() {
  return (
    <section className="pageBox">
      <h1>News Competitive Italia</h1>

      <div className="featuredNews">
        <span>{articles[0].category}</span>
        <h2>{articles[0].title}</h2>
        <p>{articles[0].preview}</p>
        <Link to={`/news/${articles[0].slug}`}>
          <button>Leggi tutto →</button>
        </Link>
      </div>

      <h2 className="sectionTitle">Ultime news</h2>

      <div className="newsGrid">
        {articles.slice(1).map((article) => (
          <div className="newsCard" key={article.slug}>
            <span>{article.category}</span>
            <h2>{article.title}</h2>
            <p>{article.preview}</p>
            <Link to={`/news/${article.slug}`}>
              <button>Leggi →</button>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

function CompetitivePage() {
  return (
    <section className="pageBox">
      <h1 style={{ color:"white" }}>
  Competitive Italia
</h1>
      <div className="newsCard">
        <h2 style={{ color:"#a855f7" }}>
  Top Duo Italia
</h2>
        <p>Classifiche, ultimi placement e aggiornamenti.</p>
      </div>
    </section>
  );
}
function PlayerProfile() {
  const { name } = useParams();

  const player = players.find((p) => p.name === name);

  if (!player) {
    return <h1 className="notFound">Giocatore non trovato.</h1>;
  }

  return (
    <section className="profilePage">
     <div className="profileCard">
  <div className="profileHeader">
    <div className="avatar">{player.name.charAt(0)}</div>

    <div className="profileHeaderInfo">
      <h1>{player.name}</h1>
      <span className="online">● Online</span>
    </div>
  </div>
        <div className="profileInfo">
          <p><strong>PR:</strong> {player.pr}</p>
          <p><strong>Ruolo:</strong> {player.ruolo}</p>
          <p><strong>Input:</strong> {player.input}</p>
          <p><strong>Piattaforma:</strong> {player.piattaforma}</p>
          <p><strong>Età:</strong> {player.eta}</p>
        </div>

        <div className="profileSection">
          <h2>Bio</h2>
          <p>Cerco un duo competitivo serio per tornei, Cash Cup e FNCS.</p>
        </div>

        <div className="profileSection">
          <h2>Cerco</h2>
          <ul>
            <li>3500+ PR</li>
            <li>Microfono</li>
            <li>Mentalità competitiva</li>
            <li>Disponibilità costante</li>
          </ul>
        </div>

        <button className="contactButton">Invia richiesta</button>
      </div>
    </section>
  );
}
function Dropdown({ label, emoji, value, options, onChange }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="dropdown">
      <button className="dropdownButton" onClick={() => setOpen(!open)}>
        <span>{emoji} {value === "Tutti" ? label : value}</span>
        <span>▼</span>
      </button>

      {open && (
        <div className="dropdownMenu">
          <button onClick={() => { onChange("Tutti"); setOpen(false); }}>Qualsiasi</button>
          {options.map((option) => (
            <button key={option} onClick={() => { onChange(option); setOpen(false); }}>
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}function ArticlePage() {
  const { slug } = useParams();

  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return <h1 className="notFound">Articolo non trovato.</h1>;
  }

  return (
    <section className="articlePage">
      <Link to="/news" className="backLink">← Torna alle news</Link>

      <span className="articleCategory">{article.category}</span>
      <h1>{article.title}</h1>

      {article.body.split("\n\n").map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </section>
  );
}

function LoginModal({ onClose }) {
  return (
    <div className="modalOverlay">
      <div className="loginModal">
        <button className="closeModal" onClick={onClose}>×</button>
        <h2>
          <span className="logoWhite">Comp</span>
          <span className="logoPurple">Hub</span>
        </h2>
        <p>Accedi per creare il tuo profilo e trovare un duo.</p>
        <button className="discordLogin">Continua con Discord</button>
      </div>
    </div>
  );
}

function App() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <BrowserRouter>
      <main className="page">
        <Navbar onLoginClick={() => setShowLogin(true)} />

        <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/duo" element={<DuoPage />} />
  <Route path="/news" element={<NewsPage />} />
  <Route path="/competitive" element={<CompetitivePage />} />
  <Route path="/player/:name" element={<PlayerProfile />} />
  <Route path="/news/:slug" element={<ArticlePage />} />
</Routes>

        {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
      </main>
    </BrowserRouter>
  );
}


export default App;