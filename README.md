# Anishka — Digital Designer

Статическое портфолио на Astro, CSS и Vanilla JavaScript. Сейчас реализована только главная страница; навигация ведёт к её реальным секциям, поэтому неработающих ссылок на будущие страницы нет.

## Запуск

```bash
npm install
npm run dev
```

Production-сборка:

```bash
npm run build
npm run preview
```

## Где редактировать

- `src/data/site.ts` — тексты профиля, ссылки и данные карточек.
- `src/components/` — переиспользуемые компоненты страницы.
- `src/styles/global.css` — дизайн-токены, сетка и адаптивные стили.
- `public/scripts/site.js` — минимальная логика переключателей.
- `public/images/anishka-portrait.png` — портрет.

## Дальнейшее развитие

Будущие маршруты можно добавлять в `src/pages/`: `work`, `work/[slug]`, `playground`, `about`, `services`, `contact` и `product`. Карточки уже отделены от разметки и могут позже получать ссылки на кейсы без изменения сетки.
