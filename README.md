# English Everyday — React Native / JavaScript
Лабораторна робота №3. Мобільний застосунок для вивчення англійської.

## Запуск
1. Встановити Node.js LTS (рекомендовано 22 або новішу підтримувану версію), VS Code та Expo Go на телефон.
2. Розпакувати ZIP, відкрити папку EnglishEveryday у VS Code.
3. У терміналі виконати `npm install`, потім `npx expo install --fix`, потім `npx expo start`.
4. Телефон і ПК мають бути в одній Wi-Fi мережі. Відкрити QR у Expo Go (Android) або через Camera (iOS). Якщо локальна мережа блокує підключення: `npx expo start --tunnel`.
5. Проєкт орієнтовано на SDK 56. Якщо поточний Expo Go вимагає інший SDK, див. https://docs.expo.dev/workflow/upgrading-expo-sdk-walkthrough/ або використайте сумісний Expo Go для Android за https://expo.dev/go. На фізичному iPhone доступна лише актуальна версія Expo Go.

## Вимоги
- JavaScript і React Native: App.js, screens, components, Expo.
- Redux Toolkit: redux/store.js, configureStore, createSlice, Provider, useSelector/useDispatch.
- AsyncStorage: відновлення та збереження прогресу.
- Мережевий GET: services/dictionary.js, Free Dictionary API. Потрібен інтернет; API повертає англійські визначення.
- Native Stack: Welcome → Main → WordDetails; Back повертає до теми.
- Bottom Tabs: Home, Words, Quiz, Dictionary, Profile.
- 7 екранів, 4 теми, 40 слів, 20 питань у банку (5 випадкових за спробу), статистика, збережені слова, власні SVG-персонажі.

## Перевірка для захисту
1. Welcome → Get started. Перемкнути всі вкладки.
2. Words → Food → apple → торкнутися картки → Mark as learned → Save word. Назад → Profile: лічильник збільшився.
3. Quiz: відповісти на п'ять питань → Finish quiz → Profile: результат у history.
4. Dictionary: ввести journey → Search → визначення → Save word → Profile.
5. Закрити застосунок та відкрити знову: прогрес має відновитися.
6. Спробувати неіснуюче слово та відсутність інтернету: має з'явитися повідомлення.

Статус перевірки: синтаксис і структура джерел перевіряються окремо; повний запуск Expo та API необхідно протестувати на пристрої. Реєстрація і власний сервер не потрібні.
