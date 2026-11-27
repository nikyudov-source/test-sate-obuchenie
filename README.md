# Мой курс и путь после обучения

Одностраничный сайт о курсе Евгения: кто я, чему обучаюсь и к чему хочу прийти после обучения.

## Запуск

```bash
npm install
npm run dev
```

## Сборка

```bash
npm run build
```

Готовая сборка лежит в `dist/`. Основной контент страницы — в `src/pages/Home.tsx`, визуальная система — в `src/index.css`.

## GitHub Pages

В репозитории есть workflow `.github/workflows/pages.yml`: он собирает `dist/` и деплоит сайт в GitHub Pages.

Разовая настройка в GitHub: Settings → Pages → Build and deployment → Source → GitHub Actions.

Адрес сайта после включения: `https://nikyudov-source.github.io/test-sate-obuchenie/`.
