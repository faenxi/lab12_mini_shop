# Mini Shop

Невеликий інтернет-магазин (SPA): каталог товарів, пошук, категорії, сортування, пагінація, сторінка товару, кошик з оформленням замовлення, обране, додавання товару, темна тема.

**Предметна область:** Mini Shop (тема №1 лабораторної роботи №12).

**Deployed version:** `https://<your-project>.vercel.app` *(вставте посилання після деплою)*

## Стек

React 19, TypeScript, Vite, React Router, TanStack Query, Zustand, React Hook Form + Zod, Bootstrap 5 (єдиний підхід до стилізації). Node.js 22.22+.

API: [DummyJSON](https://dummyjson.com) — ресурси `products` та `products/categories` (пов'язані: `product.category` = `category.slug`), `carts/add` для замовлення.

## Запуск

```bash
npm install
npm run dev        # http://localhost:5173
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm run build      # production-збірка
```

## Архітектура (type-first)

```
src/
  api/           http.ts — єдине місце з fetch
  repositories/  productRepository, orderRepository — робота з API + перетворення DTO → модель UI
  hooks/         TanStack Query: useProducts, useProduct, useCategories, useCreateProduct, useCheckout
  store/         Zustand: cartStore, favoritesStore, themeStore (з persist)
  schemas/       Zod-схеми форм
  types/         моделі UI
  components/    повторно використовувані компоненти (ProductCard, Pagination, FormField, LoadingState, ErrorState, EmptyState, ...)
  pages/         сторінки-маршрути (lazy)
```

Напрямок залежностей: `pages → components → hooks / store → repositories → api`. UI ніколи не викликає `fetch` напряму — лише через hooks та Repository.

Формат DummyJSON (`thumbnail`, необов'язковий `brand` тощо) перетворюється на модель UI (`image`, `brand`) у `productRepository`.

## Server state та client state

- **Server state** (товари, категорії, один товар, створення товару, замовлення) — TanStack Query. Кеш, loading/error, повторний запит, інвалідація після mutation (`invalidateQueries(['products'])`).
- **Client/UI state** — Zustand з `persist` (localStorage): кошик, обране (лише id товарів), тема. Це дані, якими володіє користувач, сервер їх не зберігає.
- Фільтри каталогу (`q`, `category`, `sort`, `page`) зберігаються в URL (query params).

## Маршрути

| Маршрут | Опис |
| --- | --- |
| `/` | каталог: пошук, категорія, сортування, пагінація (query params) |
| `/products/:id` | деталі товару (dynamic route) |
| `/cart` | кошик + форма оформлення замовлення |
| `/favorites` | обране |
| `/add-product` | форма створення товару |

## Додаткові можливості

1. Lazy routes (`React.lazy` + `Suspense`).
2. Темна тема зі збереженням у localStorage.
