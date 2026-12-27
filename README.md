# Craft Furniture — React Web Application

Веб-приложение мастерской мебели на заказ **Craft Furniture** (Алматы), разработанное в рамках серии практических заданий (ДЗ №1 — ДЗ №13).

## Стек технологий
- **React 19 + Vite**
- **React Router v7** (`BrowserRouter`, `Routes`, `Outlet`, `ProtectedRoute`, `useParams`, `useSearchParams`)
- **Context API** (`ThemeContext`, `AuthContext`, `CartContext` с сохранением в `localStorage`)
- **Оптимизация и архитектура**: `React.memo`, `useMemo`, `useCallback`, `React.lazy` + `Suspense`, `ErrorBoundary`, `createPortal`, кастомный хук `useFetch` с `AbortController`

## Основные маршруты
- `/` — Главная страница
- `/catalog` и `/product/:id` — Каталог и карточка модели
- `/checkout` — Защищённое оформление заказа
- `/register` — Форма регистрации с валидацией (ДЗ №8)
- `/performance` — Оптимизированный каталог из 20 позиций (ДЗ №9)
- `/api-catalog` — Загрузка данных через `useFetch` (ДЗ №10)
- `/resilience` — Проверка `ErrorBoundary` и состояния провайдеров (ДЗ №11)
- `/configurator` — Конфигуратор изделия и модальное окно через `createPortal` (ДЗ №12)
- `/summary` — Итоговая карта проекта (ДЗ №13)

## Запуск локально
```bash
npm install
npm run dev
