import { useEffect, useRef, useState } from "react";
import {
  bio,
  books,
  institute,
  interview,
  keys,
  nav,
  profile,
  projects,
  resources,
  steps,
  teen,
} from "./data";
const asset = (file: string) =>
  (globalThis as typeof globalThis & { offlineImages?: Record<string, string> })
    .offlineImages?.[file] ?? "./" + file;
function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
    >
      <path d="M5 19 19 5M5 5h14v14" />
    </svg>
  );
}
function Hero() {
  const menu = useRef<HTMLDialogElement>(null);
  return (
    <section className="hero" id="top">
      <picture>
        <source
          media="(max-aspect-ratio: 1/1)"
          srcSet={asset("molodtsov-hero-mobile-4k.webp")}
        />
        <img
          fetchPriority="high"
          src={asset("molodtsov-hero-4k.webp")}
          alt="Руслан Молодцов"
        />
      </picture>
      <header>
        <a className="logo" href="#top">
          Молодцов
        </a>
        <nav>
          {nav.slice(0, -1).map(([id, t]) => (
            <a href={"#" + id} key={id}>
              {t}
            </a>
          ))}
        </nav>
        <a className="connect" href="#contacts">
          Связаться <Arrow />
        </a>
        <button
          className="burger"
          aria-label="Открыть меню"
          onClick={() => menu.current?.showModal()}
        >
          <i />
          <i />
        </button>
      </header>
      <dialog ref={menu}>
        <div>
          <span className="logo">Молодцов</span>
          <button
            aria-label="Закрыть меню"
            onClick={() => menu.current?.close()}
          >
            ×
          </button>
        </div>
        {nav.map(([id, t]) => (
          <a key={id} href={"#" + id} onClick={() => menu.current?.close()}>
            {t}
            <Arrow />
          </a>
        ))}
      </dialog>
      <div className="statement">
        <h1>
          Искусство
          <br />
          менять
          <br />
          жизнь
        </h1>
        <p>
          Более 25 лет в&nbsp;психологии. Помощь подросткам, взрослым и&nbsp;их
          семьям.
        </p>
      </div>
      <a className="cta" href="#projects">
        Моя деятельность <Arrow />
      </a>
    </section>
  );
}
function Family() {
  const [active, setActive] = useState(0);
  return (
    <section className="family pad" id="family">
      <div>
        <small>Подростковая реабилитация</small>
        <h2>
          Подросткам
          <br />и их родителям
        </h2>
      </div>
      <img
        loading="lazy"
        src={asset(steps[active][2])}
        alt={
          [
            "Комната для групповых встреч",
            "Учебный класс центра",
            "Здание центра в Подмосковье",
          ][active]
        }
      />
      <div className="steps">
        {steps.map(([title, text, , url, label], i) => (
          <article key={title}>
            <button
              aria-expanded={i === active}
              aria-controls={"part" + i}
              onClick={() => setActive(i)}
            >
              {title}
              <span>{i === active ? "−" : "+"}</span>
            </button>
            <div id={"part" + i} hidden={i !== active}>
              <p>{text}</p>
              <a className="line" href={teen + url}>
                {label}
                <Arrow />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
const strips = [
  ["group.webp", "lake.jpg", "institute.jpg", "wave.jpg"],
  ["river.jpg", "ruslan.webp", "wave.jpg", "lake.jpg"],
  ["wave.jpg", "institute.jpg", "woods.jpg", "river.jpg"],
  ["lake.jpg", "woods.jpg", "wave.jpg", "ruslan.webp"],
];
function Wall({ library = false }: { library?: boolean }) {
  const [paused, set] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) =>
      el.classList.toggle("away", !entry.isIntersecting),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const lines = library
    ? [0, 1, 2].map((n) => books.map((_, i) => books[(i + n) % 3][3] + ".webp"))
    : strips;
  return (
    <div
      ref={ref}
      className={
        "wall " + (paused ? "paused " : "") + (library ? "paperwall" : "")
      }
    >
      <div className="vanish" aria-hidden="true">
        <div className="plane">
          {lines.map((row, i) => (
            <div className="reel" key={i}>
              {[...row, ...row, ...row].map((src, j) => (
                <div className={"still " + src.split(".")[0]} key={j}>
                  <img loading="lazy" src={asset(src)} alt="" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button
        className="freeze"
        onClick={() => set(!paused)}
        aria-label={
          (paused ? "Запустить" : "Остановить") +
          (library ? " движение обложек" : " движение фотографий")
        }
      >
        <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span>
      </button>
    </div>
  );
}
function ProjectArt({ img }: { img: string }) {
  if (img === "system")
    return (
      <div className="system-art" aria-hidden="true">
        <div className="orbit">
          {Array.from({ length: 29 }, (_, i) => (
            <i
              key={i}
              style={{
                transform:
                  "rotate(" +
                  (i * 4.4 - 62) +
                  "deg) translateX(" +
                  (i - 14) * 1.25 +
                  "%)",
              }}
            />
          ))}
        </div>
        <b>Система</b>
      </div>
    );
  if (img === "keyhole")
    return (
      <div className="key-art" aria-hidden="true">
        <img src={asset("river.jpg")} alt="" loading="lazy" />
      </div>
    );
  return <img loading="lazy" src={asset(img)} alt="" />;
}

function App() {
  return (
    <>
      <main>
        <Hero />
        <section id="about" className="profile-spread">
          <Wall />
          <div>
            <h2>Руслан Молодцов</h2>
            <p className="lead">
              Клинический психолог, преподаватель и&nbsp;автор книг. Основатель
              института «Образ Мысли» и&nbsp;реабилитационного центра «Ключи».
            </p>
            <a href="#bio" className="line">
              Профессиональный путь <Arrow />
            </a>
          </div>
          <div className="numbers">
            {[
              ["25+", "лет практики"],
              ["12 000", "студентов института"],
              ["40+", "преподавателей института"],
            ].map(([n, t]) => (
              <div key={n}>
                <strong>{n}</strong>
                {t}
              </div>
            ))}
          </div>
        </section>
        <section className="pad projects" id="projects">
          <h2>Проекты</h2>
          <div className="tiles">
            {projects.map(([title, type, text, img, url]) => (
              <a className="tile" href={url} key={title}>
                <div className="frame">
                  <ProjectArt img={img} />
                  <span>
                    <Arrow />
                  </span>
                </div>
                <small>{type}</small>
                <h3>{title}</h3>
                <p>{text}</p>
              </a>
            ))}
          </div>
        </section>
        <Family />
        <section id="books" className="book-spread">
          <Wall library />
          <div className="reading">
            <h2>Книги</h2>
            {books.map(([title, text, url]) => (
              <a href={url} key={title}>
                <h3>
                  {title}
                  <Arrow />
                </h3>
                <p>{text}</p>
              </a>
            ))}
            <a className="line" href={institute + "/shop"}>
              Все книги <Arrow />
            </a>
          </div>
        </section>
        <section id="media" className="media">
          <img
            loading="lazy"
            src={asset("ruslan.webp")}
            alt="Руслан Молодцов в кресле"
          />
          <div>
            <small>Интервью на RUTUBE · 2025</small>
            <h2>
              Как говорить
              <br />с подростком
              <br />о зависимости?
            </h2>
            <p>
              Руслан Молодцов о разнице поколений, влиянии интернета и доверии
              между детьми и родителями.
            </p>
            <a className="cta" href={interview}>
              Смотреть интервью <Arrow />
            </a>
          </div>
        </section>
        <section id="bio" className="pad split">
          <div>
            <small>Образование</small>
            <h2>
              Профессиональный
              <br />
              путь
            </h2>
          </div>
          <div>
            {bio.map(([y, t, d]) => (
              <article key={y}>
                <small>{y}</small>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
            <article>
              <small>Преподавание</small>
              <h3>Российский университет дружбы народов</h3>
              <p>Программа «Психология зависимостей: современный подход».</p>
              <a className="line" href={profile}>
                Профиль на сайте РУДН <Arrow />
              </a>
            </article>
          </div>
        </section>
        <section className="pad split papers" id="library">
          <h2>Публикации</h2>
          <div>
            {resources.map(([t, d, u]) => (
              <a key={t} href={institute + u}>
                <small>{d}</small>
                <h3>
                  {t}
                  <Arrow />
                </h3>
              </a>
            ))}
          </div>
        </section>
      </main>
      <footer className="pad" id="contacts">
        <h2>Связаться</h2>
        <div>
          {[
            [
              "Индивидуальная консультация",
              "Запись через центр «Ключи»",
              keys + "/teem/ruslan-molodcov",
            ],
            [
              "Помощь подростку",
              "Консультация для семьи",
              teen + "/konsultaciya-psihologa",
            ],
            [
              "Сотрудничество и медиа",
              "welcome@obrazm.ru · институт «Образ Мысли»",
              "mailto:welcome@obrazm.ru",
            ],
          ].map(([t, d, u]) => (
            <a href={u} key={t}>
              <h3>
                {t}
                <Arrow />
              </h3>
              <p>{d}</p>
            </a>
          ))}
        </div>
        <div className="row">
          <a className="logo" href="#top">
            Молодцов
          </a>
          <a href="#top" className="line">
            Наверх ↑
          </a>
        </div>
      </footer>
    </>
  );
}
export default App;
