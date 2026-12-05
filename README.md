# Тихий дом — мебель (TypeScript + React + three.js)

## Как запустить в VS Code

1. Установите Node.js (версия 18 или новее).
2. Откройте папку `mebel-shop-ts` в VS Code.
3. В терминале VS Code выполните:

```bash
npm install
npm run dev
```

4. Откройте адрес, который покажет терминал (обычно http://localhost:5173).

## Структура

```
src/
  main.tsx                  точка входа, подключает корзину
  App.tsx                   шапка, переключение каталог / товар
  types.ts                  типы Product, CartItem
  data/products.ts          список товаров, цены, цвета
  cart/CartContext.tsx      корзина на React Context (хранится только в памяти)
  components/
    Catalog.tsx             сетка товаров
    ProductPage.tsx         страница товара, выбор цвета, кнопка «в корзину»
    Viewer3D.tsx            сцена three.js: вращение, зум
    FurnitureModel.tsx      3D-модели мебели как React-компоненты
    CartDrawer.tsx          боковая панель корзины
  utils/format.ts           форматирование цены
  styles.css                стили
```

## Как добавить товар

Откройте `src/data/products.ts` и добавьте объект в массив `PRODUCTS`.
Поле `kind` должно быть одним из: `sofa`, `armchair`, `table`, `lamp`.
Чтобы новая форма отличалась, добавьте её компонент в `FurnitureModel.tsx`.

## Сборка

```bash
npm run build
```

## Публикация на GitHub Pages

1. Положите файлы проекта в корень репозитория (рядом с `package.json`), включая `.github/workflows/deploy.yml` и `package-lock.json`.
2. В репозитории: Settings → Pages → Source → **GitHub Actions**.
3. Отправьте код в ветку `main`. Workflow соберёт сайт и опубликует его.
4. Адрес: `https://<ваш-логин>.github.io/<имя-репозитория>/`.
