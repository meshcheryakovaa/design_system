# Дизайн-системы цифровых сервисов

| Система | Когда применять | Файлы |
|---|---|---|
| **01 / Модуль** | Светлый интерфейс, формы, каталоги, аналитика | [CSS](Modul.css) · [JSON](design-system.json) · [Пример](examples/start.html) |
| **02 / P–1** | Тёмный технический атлас, интерактивная модель, график и паспорт | [Руководство](p1/README.md) · [CSS](p1/P1.css) · [JSON](p1/design-system.json) · [Пример](p1/start.html) |

**GitHub MCP** · Начните с [systems.json](systems.json) и [AGENTS.md](AGENTS.md). Пути в манифестах отсчитываются от корня репозитория. Системы подключаются независимо. Для существующих проектов по умолчанию сохранён «Модуль».

> Примени P–1 из meshcheryakovaa/design_system через GitHub MCP. Прочитай systems.json и AGENTS.md, выбери systems.p1.manifest, затем загрузи указанные CSS и пример. Сохрани функциональность приложения.

[Скачать обе системы](https://github.com/meshcheryakovaa/design_system/archive/refs/heads/main.zip) · После распаковки откройте index.html для «Модуля» или p1/index.html для P–1.

---

![Модуль — дизайн-система](cover.svg)

# Модуль · 1.0.0

Визуальная система для веб-сервисов с русскоязычным интерфейсом. Один CSS-файл, без сборки и обязательных JS-зависимостей. Для ИИ доступен компактный JSON с токенами и готовой разметкой.

[Стили](Modul.css) · [Манифест для ИИ](design-system.json) · [Правила для агентов](AGENTS.md) · [Пример формы](examples/start.html) · [Исходник брендбука](index.html)

## Запуск за минуту

[Скачайте ZIP](https://github.com/meshcheryakovaa/design_system/archive/refs/heads/main.zip), распакуйте и откройте **index.html** для просмотра брендбука или **examples/start.html** для проверки компонентов. Интернет не нужен. Если Montserrat отсутствует, браузер выберет доступный системный шрифт.

### Обычный HTML

Скопируйте Modul.css рядом со страницей. Область действия стилей ограничена классом `modul`. Поместите компоненты внутрь этого контейнера.

```html
<link rel="stylesheet" href="./Modul.css">
<main class="modul">
  <span class="tag">Проект 01</span>
  <h1 class="title">Исследования</h1>
  <div class="modules">
    <article class="card">
      <h2>Фильтрация</h2>
      <span class="meta">12 опытов</span>
    </article>
    <div class="panel">Все результаты обработаны</div>
  </div>
</main>
```

### React, Vue и другие проекты со сборкой

Установка из GitHub через npm. Публикация в реестре npm не требуется.

```sh
npm install github:meshcheryakovaa/design_system#main
```

В точке входа приложения подключите стили один раз.

```js
import '@meshcheryakovaa/design-system/Modul.css'
```

В React используйте `className="modul"` и `className="btn primary"`. Для повторяемой сборки замените main в команде на полный SHA нужного коммита и сохраните lock-файл. Версия в JSON обозначает версию дизайна.

## GitHub MCP

В клиенте с подключённым GitHub MCP достаточно доступа на чтение содержимого репозитория. Отдельный сервер для «Модуля» не требуется. Передайте агенту следующий запрос.

> Примени дизайн-систему «Модуль» к текущему проекту. Через GitHub MCP прочитай meshcheryakovaa/design_system, сначала design-system.json, затем AGENTS.md и Modul.css из той же ревизии. Возьми разметку из components и при необходимости examples/start.html. Подключи стили локально, сохрани логику приложения. Проверь мобильный вид, клавиатуру и состояния формы. Укажи использованную ревизию.

Пример аргументов инструмента `get_file_contents` для клиентов, которые его предоставляют

```json
{
  "owner": "meshcheryakovaa",
  "repo": "design_system",
  "path": "design-system.json",
  "ref": "refs/heads/main"
}
```

В клиентах с `fetch_file` используйте `repository_full_name: meshcheryakovaa/design_system`, `path: design-system.json` и `ref: main`. Если GitHub MCP недоступен, передайте агенту локальные копии манифеста, AGENTS.md и CSS.

## Карта компонентов

| Задача | Класс | Правило |
|---|---|---|
| Название продукта | .logo | Короткая подпись |
| Контекст и заголовок | .tag, .title | Один главный заголовок |
| Параметры | .meta | Короткие значения с единицами |
| Группа карточек | .modules, .card | Число колонок зависит от ширины |
| Схема | .grid | Сетка только на фоне иллюстрации |
| Итог | .panel | Подписывайте статус словами |
| Действия | .btn, .btn.primary | Одно главное действие на блок |
| Ввод | .field | Связать с label, ошибку с aria-describedby |

## Адаптация и обновление

Для своего бренда переопределите переменные после импорта в отдельном файле. Добавьте второй класс на тот же контейнер. Проверьте контраст после замены цветов.

```css
.modul.my-service {
  --action: #185580;
  --signal: #39ACE7;
}
```

Источник значений — Modul.css. При изменении переменных синхронизируйте tokens в design-system.json, версию пакета в package.json и systems.json, примеры и брендбук. Запустите `node check.mjs` из корня. Проверка сверяет токены, классы, состояния, версии и синтаксис встроенных скриптов. Визуальный контроль выполняется отдельно.
