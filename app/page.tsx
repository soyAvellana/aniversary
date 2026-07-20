"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  CalendarHeart,
  ChevronDown,
  CloudSun,
  Droplets,
  Heart,
  Leaf,
  LockKeyhole,
  Music2,
  ExternalLink,
  Quote,
  Sparkles,
  Volume2,
} from "lucide-react";

const PIN = "2007";

const memories = [
  {
    date: "Nuestro comienzo",
    title: "El destino nos encontró",
    text: "Nos conocimos en un festival con más de 40.000 personas. Entre tanta gente, el universo hizo que nuestros caminos se cruzaran. De todas las posibilidades, nos eligió a nosotras. Y desde ese momento, mi vida cambió para siempre.",
    emoji: "🌱",
  },
  {
    date: "Nuestro momento favorito",
    title: "Las pequeñas cosas contigo",
    text: "Nuestro momento favorito no es solo uno. Son todas esas risas que compartimos, las conversaciones profundas hasta altas horas de la noche, las miradas cómplices y la tranquilidad de simplemente estar juntas. Ahí es donde soy más feliz.",
    emoji: "🌈",
  },
  {
    date: "Hoy",
    title: "Dos años de nosotras",
    text: "Han pasado 730 días llenos de amor, abrazos, aventuras, mensajes interminables y recuerdos que guardaré para siempre. Y lo más bonito es saber que nuestra historia apenas está comenzando.",
    emoji: "💚",
  },
];

const songs = [
  {
    title: "Die With A Smile",
    artist: "Lady Gaga & Bruno Mars",
    note: "Cada vez que la escucho, me recuerda lo afortunada que soy de tenerte 🤍",
    spotifyUrl: "https://open.spotify.com/track/5ADJVsnEDiXfN4AD2FLMZ4",
  },

  {
    title: "Bonita",
    artist: "Mon Laferte",
    note: "Porque para mí siempre serás la persona más bonita del mundo 🌸",
    spotifyUrl: "https://open.spotify.com/track/3w7MScOk9yCOS1T6wJfZWa",
  },
  {
    title: "feelslikeimfallinginlove",
    artist: "Coldplay",
    note: "Porque así se siente enamorarme de ti una y otra vez 💙",
    spotifyUrl: "https://open.spotify.com/track/3VbkxHo0L5s3HQ6w3wSe1Z",
  },
];

function AeroBubbles() {
  const bubbles = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        left: `${(i * 43) % 100}%`,
        delay: `${(i * 0.57) % 10}s`,
        duration: `${9 + (i % 7)}s`,
        size: `${18 + (i % 5) * 12}px`,
      })),
    [],
  );

  return (
    <div className="aero-bubbles" aria-hidden="true">
      {bubbles.map((bubble) => (
        <span
          key={bubble.id}
          style={{
            left: bubble.left,
            animationDelay: bubble.delay,
            animationDuration: bubble.duration,
            width: bubble.size,
            height: bubble.size,
          }}
        />
      ))}
    </div>
  );
}

function PinGate({ onUnlock }: { onUnlock: () => void }) {
  const [digits, setDigits] = useState("");
  const [error, setError] = useState(false);

  const press = (value: string) => {
    if (digits.length >= 4) return;
    const next = digits + value;
    setDigits(next);
    setError(false);

    if (next.length === 4) {
      window.setTimeout(() => {
        if (next === PIN) onUnlock();
        else {
          setError(true);
          setDigits("");
        }
      }, 260);
    }
  };

  return (
    <main className="gate">
      <div className="sky-glow" />
      <div className="horizon" />
      <AeroBubbles />

      <section className="pin-card aero-glass">
        <div className="aero-logo">
          <LockKeyhole size={29} />
        </div>
     <p className="eyebrow">Solo para ti, Aşkım 🤍</p>

<h1>
  Antes de entrar...
  <br />
  hay algo que quiero enseñarte
</h1>

<p className="muted">
  Introduce nuestro código secreto.
</p>

        <div
          className={`pin-dots ${error ? "shake" : ""}`}
          aria-label={`${digits.length} de 4 dígitos introducidos`}
        >
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={i < digits.length ? "filled" : ""} />
          ))}
        </div>

        {error && <p className="error">Casi. Piensa en nuestro año especial 💚</p>}

        <div className="keypad">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", "⌫", "0", "♡"].map(
            (key) => (
              <button
                key={key}
                onClick={() =>
                  key === "⌫"
                    ? setDigits(digits.slice(0, -1))
                    : key === "♡"
                      ? setDigits("")
                      : press(key)
                }
                aria-label={key === "⌫" ? "Borrar" : key === "♡" ? "Reiniciar" : key}
              >
                {key}
              </button>
            ),
          )}
        </div>
       
      </section>
    </main>
  );
}

function getSpotifyEmbedUrl(url: string) {
  return url.replace("open.spotify.com/", "open.spotify.com/embed/");
}

function SongCard({ song, index }: { song: (typeof songs)[number]; index: number }) {
  return (
    <article className="spotify-card aero-glass">
      <div className="spotify-card-top">
        <div className="spotify-orb" aria-hidden="true">
          <Music2 size={24} />
          <span>0{index + 1}</span>
        </div>
        <div className="spotify-copy">
          <small>Nuestra canciones</small>
          <strong>{song.title}</strong>
          <p>{song.artist}</p>
        </div>
        <a
          className="spotify-link"
          href={song.spotifyUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`Abrir ${song.title} en Spotify`}
        >
          <ExternalLink size={17} />
        </a>
      </div>

      <div className="spotify-frame-shell">
        <iframe
          title={`${song.title} en Spotify`}
          src={getSpotifyEmbedUrl(song.spotifyUrl)}
          width="100%"
          height="152"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        />
      </div>

      <p className="spotify-note">{song.note}</p>
    </article>
  );
}

export default function Home() {
  const [unlocked, setUnlocked] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const [surprise, setSurprise] = useState(false);
  const letterRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (sessionStorage.getItem("love-unlocked") === "yes") setUnlocked(true);
  }, []);

  const unlock = () => {
    sessionStorage.setItem("love-unlocked", "yes");
    setUnlocked(true);
  };

  if (!unlocked) return <PinGate onUnlock={unlock} />;

  return (
    <main className="site-shell">
      <div className="sky-glow" />
      <AeroBubbles />

      <nav className="topbar aero-glass">
        <span>
          <Heart size={18} fill="currentColor" /> Dos años juntas
        </span>
        <button
          onClick={() => {
            sessionStorage.removeItem("love-unlocked");
            setUnlocked(false);
          }}
        >
          <LockKeyhole size={16} /> Bloquear
        </button>
      </nav>

      <section className="hero section">
        <div className="hero-orb orb-one" />
        <div className="hero-orb orb-two" />
        <div className="hero-badge">
          <CloudSun size={17} /> 20 de julio · Nuestro aniversario
        </div>
        <br></br>
        <p className="eyebrow">Para mi chica michoacana</p>
        <h1>
          Dos años contigo.
          <br />
          <em>Dos años de nosotras.</em>
        </h1>
        <p className="hero-text">Y volvería a elegirte una y otra vez.</p>

        <div className="counter aero-glass">
          <div>
            <strong>2</strong>
            <span>Años</span>
          </div>
          <b>·</b>
          <div>
            <strong>24</strong>
            <span>Meses</span>
          </div>
          <b>·</b>
          <div>
            <strong>730</strong>
            <span>Días</span>
          </div>
        </div>

        <button
          className="scroll-btn"
          onClick={() => letterRef.current?.scrollIntoView({ behavior: "smooth" })}
        >
          Nuestra historia <ChevronDown size={18} />
        </button>

        <div className="aero-landscape" aria-hidden="true">
          <div className="cloud cloud-a" />
          <div className="cloud cloud-b" />
          <div className="hill hill-back" />
          <div className="hill hill-front" />
          <div className="water" />
        </div>
      </section>

      <section className="section story">
        <div className="section-heading">
          <span>
            <CalendarHeart size={18} /> Nuestra historia
          </span>
          <h2>Mis capítulos favoritos</h2>
          <p>Algunos recuerdos son demasiado bonitos para guardarlos solo en la memoria.</p>
        </div>

        <div className="timeline">
          {memories.map((memory, i) => (
            <article className="memory aero-glass" key={memory.title}>
              <div className="memory-number">0{i + 1}</div>
              <div className="memory-emoji">{memory.emoji}</div>
              <small>{memory.date}</small>
              <h3>{memory.title}</h3>
              <p>{memory.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section letter-section" ref={letterRef}>
        <div className="section-heading">
          <span>
            <Quote size={18} /> Solo para ti
          </span>
          <h2>Una carta para ti</h2>
        </div>

        <div className={`envelope-wrap ${letterOpen ? "open" : ""}`}>
          <button
            className="envelope"
            onClick={() => setLetterOpen(true)}
            aria-label="Abrir carta"
          >
            <div className="envelope-back" />
            <div className="letter-preview">
              <Heart fill="currentColor" />
              <span>Para ti</span>
            </div>
            <div className="envelope-front" />
            <div className="envelope-flap" />
          </button>

          {letterOpen && (
            <article className="love-letter aero-glass">
              <button onClick={() => setLetterOpen(false)} aria-label="Cerrar carta">
                ×
              </button>
              <p className="letter-date">Nuestro segundo aniversario</p>
         <h3>Mi Aşkım,</h3>

<p>
  Ya son dos años juntas... y la verdad es que todavía me cuesta creer lo
  rápido que ha pasado el tiempo.
</p>

<p>
  Quién iba a pensar que, entre más de 40.000 personas en un festival, el
  universo haría que nos encontráramos. Y, aun así, aquí estamos. Tú y yo.
  Nosotras. ❤️
</p>

<p>
  Gracias por estar siempre a mi lado, por escucharme, por hacerme reír hasta
  que me duele la guata, por nuestras conversaciones de horas y por quererme
  incluso cuando yo misma no soy tan fácil.
</p>

<p>
  La distancia nunca ha sido fácil, pero contigo entendí que el amor no se mide
  en kilómetros. Se mide en las ganas de seguir eligiéndonos todos los días. Y
  yo te elegiría una y mil veces más.
</p>

<p>
  Mi lugar favorito siempre será donde estés tú. Da igual si estamos riéndonos
  por cualquier tontería, hablando de la vida o simplemente disfrutando del
  silencio. Contigo todo se siente como casa.
</p>

<p>
  Gracias por estos dos años tan bonitos, aşkım. Esto es solo el comienzo de
  nuestra historia. Te amo muchísimo. 🤍
</p>
              <p className="signature">
                Siempre tuya
                <br />
                <strong>-Haz ♥</strong>
              </p>
            </article>
          )}
        </div>

        {!letterOpen && <p className="open-hint">Toca el sobre para abrir la carta</p>}
      </section>

      <section className="section playlist">
        <div className="section-heading">
          <span>
            <Volume2 size={18} /> Nuestra playlist
          </span>
          <h2>Canciones que suenan a nosotras</h2>
          <p>Cambia los enlaces de ejemplo por nuestras canciones favoritas de Spotify.</p>
        </div>
        <div className="songs">
          {songs.map((song, i) => (
            <SongCard key={song.title} song={song} index={i} />
          ))}
        </div>
      </section>

      <section className="section nature-note">
        <div className="nature-card aero-glass">
          <div className="nature-icon">
            <Leaf size={30} />
          </div>
          <div>
            <p className="eyebrow">Mi lugar favorito</p>
            <h2>Donde estés tú, ahí está mi hogar.</h2>
          </div>
          <Droplets className="droplets" size={54} />
        </div>
      </section>

      <section className="section finale">
        <div className={`final-card aero-glass ${surprise ? "celebrate" : ""}`}>
          <span className="big-heart">♥</span>
          <p className="eyebrow">Una última cosa</p>
          <h2>
            {surprise
              ? "Te amo con cada gota de este mundo 💙"
              : "¿Lista para tu sorpresa?"}
          </h2>

          {!surprise ? (
            <button className="primary" onClick={() => setSurprise(true)}>
              <Sparkles size={18} /> Abrir 
            </button>
          ) : (
            <>
              <div className="confetti" aria-hidden="true">
                {Array.from({ length: 28 }, (_, i) => (
                  <i key={i} />
                ))}
              </div>
              <p>Felices dos años, askim 💙</p>
            </>
          )}
        </div>
      </section>

      <footer>Hazel & Aby</footer>
    </main>
  );
}
