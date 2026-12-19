# Руслан Молодцов

React, TypeScript, Vite. Для просмотра без установки откройте Molodtsov.html в браузере. Внешние ссылки требуют интернета.

## Разработка

Node.js 22.12+ или 24. В корне проекта выполните `npm ci`, затем `npm run dev`. Команда `npm run offline` проверяет типы, собирает dist и заново создаёт автономный HTML. Для просмотра сборки выполните `npm run preview`.

## GitHub Pages

1. Распакуйте ZIP и добавьте содержимое в корень репозитория, включая скрытую папку .github. Файл package.json должен лежать в корне. Не загружайте архив целиком.
2. В Settings → Pages → Build and deployment выберите GitHub Actions.
3. Отправьте изменения в main. Если файлы уже там, откройте Actions → GitHub Pages → Run workflow. Для другой ветки поменяйте main в .github/workflows/pages.yml.
4. Ссылка появится в результате Actions. При сборке адрес передаётся в SITE_URL для canonical, Open Graph и sitemap. Для ручной публикации на другой площадке передайте публичный URL через переменную окружения SITE_URL при запуске npm run build. Иначе адреса ресурсов относительные.

Для ручного размещения сначала пересоберите dist с SITE_URL. См. SEO.md. Исходники и автономное превью публиковать вместе с dist не нужно. Никаких серверных обработчиков или отправки данных в CRM нет.

## Редактирование

- src/App.tsx — блоки, надписи Hero и контакты. src/data.ts — ссылки, проекты, книги и хронология. src/style.css — адаптив и типографика.
- В public лежат чистые WebP 3840×2160 и 2160×3840. Браузер выбирает кадр по пропорциям окна, все надписи и затемнение реализованы отдельно.
- src/render.tsx формирует HTML и JSON-LD на этапе сборки. Данные и навигация есть до запуска React. Интерактивные переключатели требуют JavaScript.
- Перед публикацией согласуйте с Русланом стаж, показатели института, фотографические права, редакционные описания и адрес для медиа. Запись идёт через «Ключи», запросы для медиа — на общий адрес института. Заголовок интервью редакционный.
- Основа шрифтов — Oswald, Manrope, Playfair Display. Лицензии в public/licenses.

## Источники материалов

Профиль РУДН https://dpo-phil.rudn.ru/teachers/molodczov-ruslan-viktorovich/
Профессиональный путь и запись https://xn--e1agfeisn3ap3e.xn--p1ai/teem/ruslan-molodcov
Стаж https://prodoctorov.ru/moskva/vrach/561509-molodcov/
Цифры и книги https://obrazm.ru/ и https://obrazm.ru/shop
Материалы https://obrazm.ru/content/library
Адрес института https://obrazm.ru/contacts
Интервью https://rutube.ru/video/d476f71ff1210ad9ac3d8e3f3ec80c8d/
Подростковый центр https://xn--d1aaofmhbafggndkf4k.xn--p1ai/

V5. Фотографии и обложки хранятся локально. Кадрирование и цветокоррекция галереи выполнены в CSS. На карточке института показано занятие из профиля преподавателя, на карточке «Ключей» — интерьер центра. Логотип клуба предоставлен заказчиком. Для замены фотографий измените strips в App.tsx. В каждом из трёх рядов по четыре уникальных кадра. При прокрутке высота мобильного Hero сохраняется до изменения ширины окна. Книги переключаются нажатием, свайпом и стрелками клавиатуры. При уменьшенном движении галерея статична.

- center — https://xn--d1aaofmhbafggndkf4k.xn--p1ai/storage/foto/centr-img-0303.webp
- ruslan — https://xn--d1aaofmhbafggndkf4k.xn--p1ai/storage/foto/sotrudnik-molodcov.webp
- school — https://xn--d1aaofmhbafggndkf4k.xn--p1ai/storage/foto/centr-dsc02674.webp
- group — https://xn--d1aaofmhbafggndkf4k.xn--p1ai/storage/foto/centr-dsc02713.webp
- https://obrazm.ru/img/books/vazhnyj-vozrast.webp
- https://obrazm.ru/img/books/muzhchina-i-zhenshchina.webp
- https://obrazm.ru/img/books/pyat-vetrov.webp
- lecture.webp — https://obrazm.ru/img/teachers/molodtsov.webp
- rudn.jpg — https://dpo-phil.rudn.ru/wp-content/uploads/2025/07/molodczov.jpg
- service.webp — https://obrazm.ru/img/books/filosofiya-sluzheniya.webp
- future.webp — https://obrazm.ru/img/books/psihologiya-budushchego.webp
- fear.webp — https://obrazm.ru/img/books/fear-chair-card-bg-v1.webp
- guide.webp — https://obrazm.ru/img/books/rukovodstvo-card-bg-v1.webp
- olivia.webp — https://obrazm.ru/img/books/olivia-card-bg-v1.webp
- hall.webp — https://xn--e1agfeisn3ap3e.xn--p1ai/images/about/g-hall.webp
- graduates.webp и interview.webp — оригиналы заказчика.
- gong.webp — расширенная и восстановленная с помощью ИИ версия фото заказчика. Исходник в originals. Перед публикацией проверьте сходство и согласие участников на размещение фотографий.

## V6

Компоненты Career и Footer вынесены в src/Closing.tsx. В src/data.ts находится единый список соцсетей для футера и поля sameAs в JSON-LD. Короткий адрес канала YouTube при проверке перенаправлял на страницу 404. Используется постоянный ID из ссылки на сайте института. Instagram подтверждён по публичному профилю и описанию канала RUTUBE. Telegram, YouTube и RUTUBE имеют общее название «Руслан Молодцов | ОБРАЗ МЫСЛИ». VK института в список личных кнопок не включён.

Образование, сведения о преподавании и тренинге сверены с профилем Руслана в «Ключах». Круглые значки образовательных этапов — авторские пиктограммы. В секции с текущей практикой использованы две фотографии Руслана. Подсветка линии зависит от положения страницы, учитывается настройка уменьшенного движения.
