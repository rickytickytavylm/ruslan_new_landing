import { useEffect, useRef } from "react";
import { bio, profile, socials, teen } from "./data";
import { asset, link, personPages } from "./pages";

const milestones = [
  {
    name: "Первый диплом",
    date: bio[0][0],
    detail:
      "В 1999 году окончил университет в Тюмени по специальности «Психология».",
    label: "Тюменский государственный университет",
    icon: "M3 9 12 4 21 9H3ZM5 11V17M10 11V17M14 11V17M19 11V17M3 20H21",
  },
  {
    name: "Гуманистическая психотерапия",
    date: bio[1][0],
    detail:
      "Изучал интегральную гуманистическую психотерапию в Москве. Позже сам преподавал в этой школе.",
    label: bio[1][1],
    icon: "M14 11a5 5 0 1 1-10 0 5 5 0 1 1 10 0Zm6 2a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z",
  },
  {
    name: "Преподавание",
    date: bio[2][0],
    detail:
      "Получил квалификацию преподавателя высшей школы. Позднее преподавал в Институте психотерапии и клинической психологии в Москве.",
    label: bio[2][1],
    icon: "M2 9 12 4 22 9 12 14 2 9ZM6 12V17Q12 21 18 17V12M22 9V16",
  },
  {
    name: "Психологическое консультирование",
    date: bio[3][0],
    detail:
      "Прошёл программу по консультированию. В этот же период изучал процессуальную работу на тренинге А. и Э. Минделл.",
    label: "Первый университет профессора В. В. Макарова",
    icon: "M12 6Q7 3 2 5V18Q7 16 12 19 17 16 22 18V5Q17 3 12 6V19",
  },
  {
    name: "Практика и супервизия",
    date: "Сегодня",
    detail:
      "Работает с зависимостями и семейными отношениями. Действительный член, тренер и супервизор межрегионального класса Профессиональной психотерапевтической лиги.",
    label: "Профиль в «Образе Мысли»",
    image: "ruslan.webp",
    href: personPages[2],
  },
  {
    name: "Подготовка психологов",
    date: "Сегодня",
    detail:
      "Обучает консультированию в институте «Образ Мысли». В РУДН преподаёт на программе «Психология зависимостей: современный подход».",
    label: "Профиль преподавателя РУДН",
    image: "rudn.jpg",
    href: profile,
  },
];
export function Career() {
  const timeline = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const list = timeline.current;
    if (!list) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let tick = 0;
    function update() {
      tick = 0;
      if (!list) return;
      if (motion.matches) {
        list.style.removeProperty("--traced");
        return;
      }
      const bounds = list.getBoundingClientRect();
      list.style.setProperty(
        "--traced",
        Math.max(0, Math.min(bounds.height, innerHeight * 0.63 - bounds.top)) +
          "px",
      );
    }
    function schedule() {
      if (!tick) tick = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
      cancelAnimationFrame(tick);
    };
  }, []);
  return (
    <section id="bio" className="career" aria-labelledby="career-heading">
      <div className="career-lead">
        <h2 id="career-heading">Профессиональный путь</h2>
        <p>
          Руслан Викторович Молодцов — клинический психолог и преподаватель
          высшей школы.
        </p>
      </div>
      <ol ref={timeline} className="timeline">
        {milestones.map(({ date, name, detail, label, icon, href, image }) => {
          const badge = image ? (
            <span
              className="portrait-mark"
              aria-hidden="true"
              style={{ backgroundImage: "url(" + asset(image) + ")" }}
            />
          ) : (
            <span className="symbol-mark">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinejoin="round"
                strokeWidth="1.45"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d={icon} />
              </svg>
            </span>
          );
          return (
            <li key={name}>
              <h3>{name}</h3>
              <span className="years">{date}</span>
              <p>{detail}</p>
              {href ? (
                <a className="attribution" href={href}>
                  {badge}
                  <span>{label} ↗</span>
                </a>
              ) : (
                <div className="attribution">
                  {badge}
                  <span>{label}</span>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

const marks = {
  Instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5.4" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.6" cy="6.6" r="1.15" stroke="none" fill="currentColor" />
    </g>
  ),
  YouTube: (
    <path
      fillRule="evenodd"
      d="M12 4.2c-2.8 0-7 .1-8.5.55C1.4 5.3 1 8 1 12s.4 6.7 2.5 7.25c1.5.45 5.7.55 8.5.55s7-.1 8.5-.55C22.6 18.7 23 16 23 12s-.4-6.7-2.5-7.25C19 4.3 14.8 4.2 12 4.2ZM10 8.7v6.6l5.8-3.3Z"
    />
  ),
  Telegram: (
    <path d="M2.2 10.7 20.7 3c1.2-.48 1.8.2 1.55 1.75L19.2 19.7c-.23 1.15-1 1.52-2.04.77l-5.73-4.25c-.75-.55-.78-1.08-.15-1.7L18 7.92c.42-.45.17-.67-.3-.35l-9.16 5.81c-.58.37-1.07.44-1.96.18L2.24 12.2c-1.1-.36-1.11-1.05-.04-1.5Z" />
  ),
  RUTUBE: (
    <>
      <path
        fillRule="evenodd"
        d="M3 6h11.3c3.2 0 4.9 1.65 4.9 4.42 0 2.3-1.08 3.58-3.18 4.15l5.5 4.43h-5.29l-5.07-4.22H6.7V19H3Zm3.7 3v2.92h7.36c1.16 0 1.56-.55 1.56-1.5S15.22 9 14.06 9Z"
      />
      <circle cx="20.7" cy="4.6" r="2" />
    </>
  ),
};
export function Footer() {
  const columns = [
    [
      "О Руслане",
      ["Биография", "#bio"],
      ["Проекты", "#projects"],
      ["Фотографии", link("foto")],
    ],
    [
      "Материалы",
      ["Книги", link("knigi")],
      ["Интервью", "#media"],
      ["Публикации", "#library"],
    ],
    [
      "Связаться",
      ["Личная консультация", personPages[1]],
      ["Помощь подростку", teen + "/konsultaciya-psihologa"],
      ["Сотрудничество", "mailto:welcome@obrazm.ru"],
    ],
  ] as const;
  return (
    <footer id="contacts" className="closing">
      <div className="footer-grid">
        <div className="footer-profile">
          <p>
            Руслан Молодцов
            <br />
            Клинический психолог, преподаватель и&nbsp;автор книг.
          </p>
          <div className="networks">
            {(Object.keys(socials) as (keyof typeof socials)[]).map((name) => (
              <a
                href={socials[name]}
                aria-label={name + " — Руслан Молодцов"}
                title={name}
                key={name}
                target="_blank"
                rel="me noopener noreferrer"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  fill="currentColor"
                >
                  {marks[name]}
                </svg>
              </a>
            ))}
          </div>
        </div>
        {columns.map(([heading, ...items]) => (
          <div className="footer-column" key={heading}>
            <h2>{heading}</h2>
            {items.map(([t, url]) => (
              <a key={t} href={url}>
                {t}
              </a>
            ))}
          </div>
        ))}
      </div>
      <svg
        className="signature"
        viewBox="0 0 1300 119"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient
            id="fade-letters"
            gradientUnits="userSpaceOnUse"
            x1="0"
            x2="0"
            y1="0"
            y2="116"
          >
            <stop stopColor="#e4e4e4" stopOpacity=".84" />
            <stop offset=".49" stopColor="#ccc" stopOpacity=".53" />
            <stop offset="1" stopColor="#888" stopOpacity="0" />
          </linearGradient>
        </defs>
        <text
          textAnchor="middle"
          x="650"
          y="158"
          textLength="1294"
          lengthAdjust="spacingAndGlyphs"
          stroke="url(#fade-letters)"
          fill="none"
        >
          МОЛОДЦОВ
        </text>
      </svg>
      <div className="fineprint">
        <span>© 2026 Руслан Молодцов</span>
        <a href="#top">
          Наверх <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
