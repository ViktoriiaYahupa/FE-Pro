# ДЗ 44. Клас для роботи з історією переходів (`HistoryTracker`)
_Створено: 05.08.2025 21:40_<br>
_Здати до: 8 серпня 01:00_
***
### Перед виконанням прочитати

- https://developer.mozilla.org/en-US/docs/Web/API/History_API<br>
- https://developer.mozilla.org/en-US/docs/Web/API/History<br>
- https://flaviocopes.com/history-api/<br>
***
### Мета: попрактикувати `History API` і зберігання маршрутів.
***
### Умови:<br>
Створіть клас `HistoryTracker`, який: <br>

1. зберігає список відвіданих `URL` в масив;<br>
2. має методи:<br>
- `push(url)` — додає запис через `pushState` і зберігає його в історії.<br>
- `back()` — переходить на попередню сторінку через `history.back()`.<br>
***
### Додатково:<br>
Використайте подію `popstate` для логування історії переходів.