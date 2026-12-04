# Шпаргалка до захисту (Mini Shop)

## Як завантажити на GitHub та задеплоїти
1. Створіть **новий** репозиторій на GitHub (наприклад `mini-shop`), порожній.
2. У папці проєкту:
   ```bash
   git init
   git add .   # краще робити по частинах, див. комміти нижче
   git remote add origin https://github.com/<логін>/mini-shop.git
   git branch -M main
   git push -u origin main
   ```
3. Деплой: vercel.com → Add New Project → оберіть репозиторій → Deploy (Vite визначиться сам, `vercel.json` для маршрутів уже є).
4. Вставте посилання в `README.md` (рядок Deployed version) і зробіть commit + push.

### Осмислена історія комітів (приклад, робіть по черзі)
```
chore: init Vite + React + TypeScript project
feat: add http client and product repository
feat: add TanStack Query hooks
feat: add catalog page with search, filter, sort, pagination
feat: add product details page
feat: add cart and favorites with Zustand persist
feat: add checkout form with Zod validation
feat: add add-product form and mutation
feat: add lazy routes and dark theme
docs: add README
```
(Можна просто групувати файли: `git add src/api src/repositories` → commit → і так далі.)

## Порядок показу на захисті
1. Відкрити deployed версію. Каталог: пошук ("phone"), вибір категорії, сортування, "Далі →". Зверніть увагу, як змінюється URL (`?q=...&sort=...&page=2`) — це **query params**.
2. Клік на товар → `/products/:id` — **dynamic route** (`useParams`).
3. "У кошик", "В обране" → вказати лічильники в шапці. Перезавантажити сторінку — дані на місці → **persistence** (Zustand persist, localStorage).
4. Кошик → форма: натиснути без даних (показує помилки **Zod**), заповнити → "Оформити замовлення" (кнопка "Відправляємо..." = **pending state**) → повідомлення про успіх (**mutation**, `POST /carts/add`).
5. "Додати товар" — друга форма, теж mutation.
6. Показати структуру проєкту та `productRepository.ts`.
7. Асинхронні стани: loading (спінер), error (червоний блок + "Спробувати ще раз"), empty ("Нічого не знайдено" — пошук `zzzz`), success.

## Відповіді на контрольні запитання (коротко)
1. **Server state vs client state.** Server state — дані, що живуть на сервері (товари); вони можуть застаріти, їх треба завантажувати й кешувати. Client state — дані інтерфейсу/користувача на клієнті (кошик, обране, тема).
2. **Чому Query і Zustand окремо.** Query вміє кеш, loading/error, refetch, інвалідацію — для серверних даних. Zustand — простий сховок для локальних даних. Кожен інструмент робить свою роботу, і дані не дублюються.
3. **QueryClient.** Об'єкт, що зберігає кеш усіх запитів і налаштування; створюється в `main.tsx` і передається через `QueryClientProvider`.
4. **Query та mutation.** Усі в папці `hooks/`: `useProducts`, `useProduct`, `useCategories` (useQuery), `useCreateProduct`, `useCheckout` (useMutation). Ключі: `['products', query]`, `['product', id]`, `['categories']`.
5. **Оновлення після mutation.** У `useCreateProduct` в `onSuccess` викликається `invalidateQueries({ queryKey: ['products'] })` — списки перезавантажуються. У `useCheckout` в `onSuccess` очищується кошик.
6. **Repository.** Відокремлює UI від API: компоненти не знають URL-ів і формату відповіді; якщо API зміниться — правимо лише Repository.
7. **HTTP-логіка.** У `src/api/http.ts` (fetch) і викликається з `repositories/`.
8. **Шлях даних.** API → `http.ts` → Repository (перетворення DTO у `Product`) → hook (useQuery) → сторінка/компонент.
9. **Чому type-first.** Файли згруповані за типом (api, hooks, store, pages) — для невеликого проєкту так простіше орієнтуватись.
10. **Client-owned state.** Кошик, обране, тема — їх створює користувач, сервер про них не знає; зберігаються в localStorage.
11. **Route params / query params.** Route param: `/products/:id` (`useParams`). Query params: `?q=&category=&sort=&page=` (`useSearchParams`) — так фільтри зберігаються в посиланні й при оновленні сторінки.
12. **Валідація форм.** Zod-схеми в `schemas/`, підключені до React Hook Form через `zodResolver`; помилки показує `FormField`.
13. **Async-стани.** loading, error (з повтором), empty, success, pending у кнопках під час mutation.
14. **Найскладніше рішення.** Фільтри в URL: пошук і категорія в DummyJSON — різні endpoint-и, тому вони взаємовиключні (вибір категорії скидає пошук і навпаки).

## Додатково (на випадок питань)
- Пошук і категорія не комбінуються, бо це обмеження DummyJSON (різні endpoint-и).
- DummyJSON не зберігає зміни: створений товар у каталозі не з'являється — це нормально (написано на сторінці).
- Додаткові пункти: lazy routes (`App.tsx`), темна тема з persistence (`themeStore.ts`).
