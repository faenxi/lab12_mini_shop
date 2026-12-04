# Mini Shop

Інтернет-магазин (SPA): каталог товарів з пошуком, категоріями, сортуванням і пагінацією, сторінка товару, кошик з оформленням замовлення, обране, додавання товару, темна тема.

**Предметна область:** Mini Shop (інтернет-магазин).

**Deployed version:** https://lab12-mini-shop.vercel.app

## Технології

React 19, TypeScript, Vite, React Router, TanStack Query, Zustand, React Hook Form + Zod, Bootstrap. API: [DummyJSON](https://dummyjson.com).

## Запуск

```bash
npm install
npm run dev
```

Відкрити http://localhost:5173 (потрібен Node.js 22.22+).

## Архітектура

Організація коду type-first: `api` (fetch), `repositories` (робота з API), `hooks` (TanStack Query), `store` (Zustand), `schemas` (Zod), `components`, `pages`.

Дані йдуть так: API → `api/http.ts` → Repository → hook → сторінка. Компоненти не викликають `fetch` напряму, лише через Repository.

## Server state та client state

- **Server state** (товари, категорії, замовлення) керує TanStack Query: кеш, loading/error, повтор запиту, оновлення після mutation.
- **Client state** (кошик, обране, тема) керує Zustand зі збереженням у localStorage.
- Фільтри каталогу (пошук, категорія, сортування, сторінка) зберігаються в URL.