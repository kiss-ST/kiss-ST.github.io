# Калькуляторы (Vue 3 + Vite)

Учебное приложение на Vue 3: линейные и квадратные уравнения, разложение числа на множители, перевод между системами счисления.

Сайт автоматически собирается и публикуется на GitHub Pages при каждом пуше в ветку `main`.

## Локальный запуск

```bash
npm install
npm run dev
```

Сборка и предпросмотр production-версии:

```bash
npm run build
npm run preview
```

## Деплой на GitHub Pages

Деплой настроен через GitHub Actions (`.github/workflows/deploy.yml`):

1. При пуше в `main` workflow устанавливает зависимости, собирает проект (`npm run build`) и выкладывает содержимое папки `dist` на GitHub Pages.
2. В настройках репозитория **Settings → Pages → Build and deployment → Source** должен быть выбран вариант **GitHub Actions** (если Pages ещё не включены, workflow включит их сам).
3. Сайт будет доступен по адресу: <https://kiss-st.github.io/>.

В `vite.config.js` задан `base: './'`, поэтому пути к скриптам, стилям и favicon относительные — сборка будет работать и в корне домена, и в подпапке (если репозиторий переименовать).
