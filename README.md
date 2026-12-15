# Софья Комарова · Портфолио

Node.js 22.12+ и pnpm 11. Установка через `pnpm install`, запуск через `pnpm dev`, проверка TypeScript и сборка через `pnpm build`, просмотр сборки через `pnpm preview`.

Vercel использует Vite, каталог сборки `dist`. Прямые ссылки на пять кейсов обрабатывает `vercel.json`.

- В `src/app` находятся точка входа, каталог проектов и общие стили.
- В `src/pages` находятся главная и кейсы, в `src/widgets` — шапка и подвал.
- Опыт работы редактируется в `src/entities/experience.ts`. Галерея использует `src/shared/Photo.tsx` и WebP из `public/work`.
- Слои Figma в локальной папке `design` для сборки не нужны и исключены из Git.

Ролик TARGET хранится в `public/work/target.mp4` и воспроизводится встроенным плеером браузера.
