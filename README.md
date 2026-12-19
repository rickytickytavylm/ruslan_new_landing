# Руслан Молодцов

React, TypeScript, Vite. Для просмотра без установки откройте Molodtsov.html в браузере. Внешние ссылки требуют интернета.

## Разработка

Node.js 22.12+ или 24. В корне проекта выполните `npm ci`, затем `npm run dev`. Команда `npm run offline` проверяет типы, собирает dist и заново создаёт автономный HTML. Для просмотра сборки выполните `npm run preview`.

## GitHub Pages

1. Распакуйте ZIP и добавьте содержимое в корень репозитория, включая скрытую папку .github. Файл package.json должен лежать в корне. Не загружайте архив целиком.
2. В Settings → Pages → Build and deployment выберите GitHub Actions.
3. Отправьте изменения в main. Если файлы уже там, откройте Actions → GitHub Pages → Run workflow. Для другой ветки поменяйте main в .github/workflows/pages.yml.
4. Ссылка появится в результате Actions. При сборке адрес передаётся в SITE_URL для canonical, Open Graph и sitemap. Для ручной публикации на другой площадке передайте публичный URL через переменную окружения SITE_URL при запуске npm run build. Иначе адреса ресурсов относительные.

Для хостинга без сборки достаточно содержимого dist. Исходники и автономное превью публиковать вместе с dist не нужно. Никаких серверных обработчиков или отправки данных в CRM нет.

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

Фото центра и портрет взяты с сайта подросткового центра. Книжные обложки взяты с сайта института. Архитектура и пейзажи — иллюстрации. Графика клуба и замочная скважина выполнены в CSS. В компоненте Wall можно поменять фотографии, в style.css — скорость рядов (animation-duration). В режиме уменьшенного движения обе ленты статичны.

- center — https://xn--d1aaofmhbafggndkf4k.xn--p1ai/storage/foto/centr-img-0303.webp

- ruslan — https://xn--d1aaofmhbafggndkf4k.xn--p1ai/storage/foto/sotrudnik-molodcov.webp

- school — https://xn--d1aaofmhbafggndkf4k.xn--p1ai/storage/foto/centr-dsc02674.webp

- group — https://xn--d1aaofmhbafggndkf4k.xn--p1ai/storage/foto/centr-dsc02713.webp

- woods — https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=85
- lake — https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=85
- wave — https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1200&q=85
- river — https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1200&q=85
- institute — https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1200&q=85
- https://obrazm.ru/img/books/vazhnyj-vozrast.webp
- https://obrazm.ru/img/books/muzhchina-i-zhenshchina.webp
- https://obrazm.ru/img/books/pyat-vetrov.webp
