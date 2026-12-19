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
import { images } from "./images";
import { asset, link, personPages } from "./pages";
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
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    const node = hero.current!;
    // Browser chrome can resize a phone vertically while the page scrolls.
    // Re-measure only when the layout width or orientation changes.
    let width = 0;
    const sync = () => {
      const next = document.documentElement.clientWidth;
      if (next === width) return;
      width = next;
      node.style.removeProperty("--heroHeight");
      delete node.dataset.crop;
      if (
        !matchMedia("(orientation: portrait)").matches ||
        !(matchMedia("(pointer: coarse)").matches || next <= 950)
      )
        return;
      const height = node.getBoundingClientRect().height;
      node.style.setProperty("--heroHeight", height + "px");
      node.dataset.crop = next / height >= 0.64 ? "wide" : "phone";
    };
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);
  return (
    <section ref={hero} className="hero" id="top">
      <picture>
        <source
          media="(max-aspect-ratio: 1/1)"
          width={2160}
          height={3840}
          srcSet={asset("molodtsov-hero-mobile-4k.webp")}
        />
        <img
          fetchPriority="high"
          src={asset("molodtsov-hero-4k.webp")}
          alt="Руслан Молодцов, клинический психолог"
          width={3840}
          height={2160}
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
      <dialog ref={menu} aria-label="Меню">
        <div>
          <span className="logo">Молодцов</span>
          <button
            aria-label="Закрыть меню"
            onClick={() => menu.current?.close()}
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M5 5L19 19M19 5L5 19" />
            </svg>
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
        <div className="motto">
          Искусство
          <br />
          менять
          <br />
          жизнь
        </div>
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
        <a className="line family-more" href={link("podrostki")}>
          Памятка для родителей <Arrow />
        </a>
      </div>
    </section>
  );
}
// Four independent frames per loop. No repeated nodes or duplicate photos.
const strips = [
  ["center.webp", "graduates.webp", "guide.webp", "lecture.webp"],
  ["gong.webp", "fear.webp", "rudn.jpg", "system.webp"],
  ["olivia.webp", "interview.webp", "hall.webp", "ruslan.webp"],
];
function Wall() {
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
  return (
    <div
      ref={ref}
      className={"wall " + (paused ? "paused" : "")}
      role="group"
      aria-label="Фотогалерея. Выпускники, занятия, книги и интервью"
    >
      <div className="vanish" aria-hidden="true">
        <div className="plane">
          {strips.map((row, i) => (
            <div className="reel" key={i}>
              {row.map((src) => (
                <div className={"still " + src.split(".")[0]} key={src}>
                  <img loading="lazy" src={asset(src)} alt={images[src].alt} />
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
          (paused ? "Запустить" : "Остановить") + " движение фотографий"
        }
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="currentColor"
        >
          <path
            d={paused ? "M6 3L21 12L6 21Z" : "M5 4H10V20H5ZM14 4H19V20H14Z"}
          />
        </svg>
      </button>
    </div>
  );
}

const categories = ["Все", "Помощь", "Обучение", "Сообщество"];
const groups = [2, 1, 1, 3];
function Projects() {
  const [filter, set] = useState(0);
  const visible = projects.filter((_, i) => !filter || groups[i] === filter);
  return (
    <section className="pad projects" id="projects">
      <h2>Проекты</h2>
      <div className="filters" role="group" aria-label="Направление проекта">
        {categories.map((name, i) => (
          <button key={i} aria-pressed={i === filter} onClick={() => set(i)}>
            {name}
          </button>
        ))}
        <span aria-live="polite">
          {visible.length} {visible.length === 1 ? "проект" : "проекта"}
        </span>
      </div>
      <div className="tiles" key={filter}>
        {visible.map(([title, type, text, img, url]) => (
          <a className="tile" href={url} key={title}>
            <div className="frame">
              <img
                className={img.split(".")[0]}
                loading="lazy"
                src={asset(img)}
                alt={images[img].alt}
              />
            </div>
            <h3>
              {title}
              <Arrow />
            </h3>
            <small>{type}</small>
            <p>{text}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
function Books() {
  const [cursor, set] = useState(0);
  const start = useRef<number | null>(null);

  const n = books.length;
  const wrap = (i: number) => ((i % n) + n) % n;
  const active = wrap(cursor);
  const shift = (delta: number) => set((i) => i + delta);
  const [title, , url] = books[active];
  return (
    <section
      id="books"
      className="books3 pad"
      aria-label="Карусель книг"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          shift(e.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div className="book-head">
        <h2>Книги</h2>
        <a className="line" href={link("knigi")}>
          Все книги <Arrow />
        </a>
      </div>
      <div
        className="fan"
        onPointerDown={(e) => {
          start.current = e.clientX;
          if (e.button !== 0) {
            start.current = null;
            return;
          }
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerCancel={() => (start.current = null)}
        onPointerUp={(e) => {
          if (start.current === null) return;
          const dx = e.clientX - start.current;
          start.current = null;
          if (Math.abs(dx) > 32) {
            shift(dx < 0 ? 1 : -1);
          } else {
            const card = document
              .elementFromPoint(e.clientX, e.clientY)
              ?.closest("[data-book]");
            if (card) {
              const idx = Number(card.getAttribute("data-book"));
              if (idx === active) window.location.assign(url);
              else shift(Number(card.getAttribute("data-pos")));
            }
          }
        }}
      >
        {[-3, -2, -1, 0, 1, 2, 3].map((pos) => {
          const i = wrap(cursor + pos);
          const [name, , , pic] = books[i];
          return (
            <button
              key={cursor + pos}
              tabIndex={pos === 0 ? 0 : -1}
              aria-hidden={Math.abs(pos) > 2}
              className={"volume " + pic}
              data-book={i}
              data-pos={pos}
              aria-label={name}
              aria-current={pos === 0}
              onClick={(e) => {
                if (e.detail === 0) {
                  if (i === active) window.location.assign(url);
                  else shift(pos);
                }
              }}
            >
              <img
                draggable={false}
                loading="lazy"
                alt={images[pic + ".webp"].alt}
                src={asset(pic + ".webp")}
              />
            </button>
          );
        })}
      </div>
      <div className="book-nav">
        <button aria-label="Предыдущая книга" onClick={() => shift(-1)}>
          ←
        </button>
        <div aria-live="polite">
          <a key={title} href={url}>
            <h3>{title}</h3>
            <span>
              О книге <Arrow />
            </span>
          </a>
        </div>
        <button aria-label="Следующая книга" onClick={() => shift(1)}>
          →
        </button>
      </div>
    </section>
  );
}
function App() {
  return (
    <>
      <main>
        <Hero />
        <section id="about" className="profile-spread">
          <div className="intro">
            <h1>
              Руслан <br />
              Молодцов
            </h1>
            <div>
              <p className="lead">
                Клинический психолог, преподаватель и&nbsp;автор книг. Основал
                подростковый центр и&nbsp;институт «Образ Мысли», а&nbsp;также
                центр реабилитации «Ключи».
              </p>
              <a href="#bio" className="line">
                Профессиональный путь <Arrow />
              </a>
              <a href={link("foto")} className="line photo-link">
                Фото <Arrow />
              </a>
            </div>
          </div>
          <Wall />
          <div className="numbers">
            {[
              ["25+", "лет практики"],
              ["12 000", "студентов и выпускников"],
              ["40+", "преподавателей института"],
            ].map(([n, t]) => (
              <div key={n}>
                <strong>{n}</strong>
                {t}
              </div>
            ))}
          </div>
        </section>
        <Projects />
        <Family />
        <Books />
        <section id="media" className="media">
          <img
            loading="lazy"
            src={asset("ruslan.webp")}
            alt={images["ruslan.webp"].alt}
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
            <small>Руслан Викторович Молодцов</small>
            <h2>
              Профессиональный
              <br />
              путь
            </h2>
          </div>
          <div>
            <article>
              <h3>Практика и преподавание</h3>
              <p>
                Руслан Викторович Молодцов — клинический психолог и
                преподаватель высшей школы. Работает с зависимостями и семейными
                отношениями. В институте «Образ Мысли» обучает психологов
                консультированию.
              </p>
              <a className="line" href={personPages[1]}>
                Профиль в центре «Ключи» <Arrow />
              </a>
            </article>
            {bio.map(([y, t, d]) => (
              <article key={y}>
                <small>{y}</small>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
            <article>
              <small>Профессиональное сообщество</small>
              <h3>Профессиональная психотерапевтическая лига</h3>
              <p>
                Действительный член, тренер и супервизор межрегионального
                класса.
              </p>
              <a className="line" href={personPages[2]}>
                Профиль в «Образе Мысли» <Arrow />
              </a>
            </article>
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
