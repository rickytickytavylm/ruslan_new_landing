import {
  books,
  profile,
  keys,
  teen,
  institute,
  resources,
  steps,
} from "./data";
import { images } from "./images";
export const personPages = [
  profile,
  keys + "/teem/ruslan-molodcov",
  teen + "/specialisty/molodcov",
];
export const offline = () =>
  (globalThis as typeof globalThis & { offlineImages?: Record<string, string> })
    .offlineImages;
export const asset = (key: string, prefix = "./") =>
  offline()?.[images[key].file] ?? prefix + images[key].file;
export const link = (slug: string, sub = false) =>
  offline()
    ? "#" + (slug || "top")
    : (sub ? "../" : "./") + (slug ? slug + "/" : "");
export const meta = {
  "": [
    "Руслан Молодцов — клинический психолог, помощь подросткам и семьям",
    "Руслан Викторович Молодцов — основатель института «Образ Мысли» и центра «Ключи». Подростковая реабилитация, консультации, образование, книги и интервью.",
    "molodtsov-hero-4k.webp",
  ],
  podrostki: [
    "Реабилитация подростков в «Образе Мысли» — Руслан Молодцов",
    "Как устроены консультация, учёба и работа с семьёй в подростковом центре «Образ Мысли». Вопросы для родителей перед первой встречей.",
    "center.webp",
  ],
  knigi: [
    "Книги Руслана Молодцова — издания и материалы для чтения",
    "Книги о подростках, отношениях и психологии будущего. Аннотации, ссылки на издания «Образа Мысли» и материалы для семейного чтения.",
    "vazhnyj-vozrast.webp",
  ],
  foto: [
    "Руслан Молодцов — фотографии, лекции и интервью",
    "Фотографии клинического психолога Руслана Викторовича Молодцова. Портреты, занятия в институте «Образ Мысли» и кадры из проектов.",
    "lecture.webp",
  ],
};
export type Slug = keyof typeof meta;
export const names = {
  foto: "Фотографии Руслана Молодцова",
  knigi: "Книги Руслана Молодцова",
  podrostki: "Реабилитация подростков в «Образе Мысли»",
};
export const gallery = [
  [
    "lecture.webp",
    "Занятие в институте",
    "Руслан Молодцов на занятии по практической психологии.",
    institute + "/programs/opp",
  ],
  [
    "graduates.webp",
    "Выпускники «Образа Мысли»",
    "Группа выпускников после завершения обучения.",
    institute,
  ],
  [
    "rudn.jpg",
    "Руслан Викторович Молодцов",
    "Фото из профиля преподавателя программы «Психология зависимостей» в РУДН.",
    profile,
  ],
  [
    "ruslan.webp",
    "Портрет психолога",
    "Фотография из профиля Руслана Молодцова в подростковом центре.",
    personPages[2],
  ],
  [
    "gong.webp",
    "У гонга",
    "Фотография из личной подборки. Кадр расширен и восстановлен с помощью ИИ.",
    "",
  ],
  [
    "interview.webp",
    "Что делать после 40?",
    "Обложка интервью с Русланом Молодцовым.",
    "",
  ],
];
function Photo({ id }: { id: string }) {
  const { alt, width, height } = images[id];
  return (
    <img
      loading="lazy"
      src={asset(id, "../")}
      alt={alt}
      width={width}
      height={height}
    />
  );
}
const questions = [
  [
    "Как подготовиться к консультации?",
    "Вспомните два-три недавних эпизода, которые вас встревожили. Что изменилось в отношениях, посещении школы или режиме дня? Отдельно запишите, как сам подросток объясняет происходящее.",
    "Кто будет на первой встрече и как специалист выслушает самого подростка?",
  ],
  [
    "Как продолжить учёбу?",
    "В загородном центре в Подмосковье в распорядок дня включены школьные занятия. С учебным куратором можно обсудить предметы, по которым у ребёнка появились пробелы.",
    "Как школа передаёт задания, кто проверяет работы и где проходит аттестация?",
  ],
  [
    "Что предстоит родителям?",
    "Семейные встречи дают возможность обсудить домашние правила и возвращение подростка домой. До начала программы стоит договориться о том, как родители будут поддерживать контакт с командой.",
    "Как часто проходят встречи и к кому обращаться после возвращения домой?",
  ],
];
export function Page({ slug }: { slug: Exclude<Slug, ""> }) {
  const home = link("", true);
  return (
    <main className={"edition " + slug}>
      <div className="mast">
        <a href={home} className="logo">
          Молодцов
        </a>
        <a href={home}>← На главную</a>
      </div>
      <h1>{names[slug]}</h1>
      {slug === "foto" ? (
        <div className="album">
          {gallery.map(([id, title, caption, source]) => (
            <figure key={id}>
              <a
                href={asset(id, "../")}
                download={offline() ? images[id].file : undefined}
              >
                <Photo id={id} />
              </a>
              <figcaption>
                <h2>{title}</h2>
                <p>{caption}</p>
                {source && <a href={source}>Источник ↗</a>}
              </figcaption>
            </figure>
          ))}
        </div>
      ) : slug === "knigi" ? (
        <>
          <div className="editions">
            {books.map(([name, desc, url, pic]) => (
              <article key={pic}>
                <Photo id={pic + ".webp"} />
                <div>
                  <h2>{name}</h2>
                  <p>{desc}</p>
                  <a href={url}>В магазине института ↗</a>
                </div>
              </article>
            ))}
          </div>
          <h2>Читать онлайн</h2>
          {resources.map(([title, text, path]) => (
            <a key={title} className="resource" href={institute + path}>
              {title} ↗<small>{text}</small>
            </a>
          ))}
        </>
      ) : (
        <>
          <p className="deck">
            Руслан Молодцов основал подростковый центр «Образ Мысли». Здесь
            психологическая помощь сочетается со школьными занятиями и работой с
            родителями. Начать можно с разговора со специалистом центра.
          </p>
          <a href={personPages[2]}>Профиль основателя ↗</a>
          {questions.map(([q, a, b], i) => (
            <article key={q}>
              <Photo id={steps[i][2]} />
              <div>
                <h2>{q}</h2>
                <p>{a}</p>
                <aside>
                  <small>Спросите у команды</small>
                  {b}
                </aside>
                <a href={teen + steps[i][3]}>{steps[i][4]} ↗</a>
              </div>
            </article>
          ))}
          <h2>Куда обратиться?</h2>
          <p>
            Запись в подростковый центр ведёт его команда. Если вы хотите
            попасть лично к Руслану Молодцову, уточните возможность консультации
            в центре «Ключи».
          </p>
          <a className="resource" href={teen + "/konsultaciya-psihologa"}>
            Консультация для семьи ↗
          </a>
          <a className="resource" href={personPages[1]}>
            Консультация Руслана Молодцова ↗
          </a>
        </>
      )}
      <div className="related">
        <a href={home}>Руслан Молодцов</a>
        {Object.entries(names)
          .filter(([id]) => id !== slug)
          .map(([id, t]) => (
            <a key={id} href={link(id, true)}>
              {t} →
            </a>
          ))}
      </div>
    </main>
  );
}
