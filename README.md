# Budget — a real-time shared budget app

A small web application to track income and expenses. Several browser tabs (or several people) connected to the same server see every change **instantly**, without refreshing.

It was built as a learning project to practice **design patterns** (MVC, Singleton, Observer, Strategy, Middleware) on a real, working app.

---

## Features

- Add an income or an expense (type, amount, category, date)
- Delete a transaction
- Live totals: income, expenses and balance
- Sort the list by date, amount or category
- Real-time sync: a change made in one tab appears in all the others
- Input checks on both the browser and the server (the amount must be a number above 0)

---

## Tech stack

| Part | Technology |
|---|---|
| Front end | HTML, CSS, plain JavaScript (no framework) |
| Back end | Node.js, Express |
| Real time | WebSocket (`ws` library) |
| Storage | In memory (an array inside the server) |

Requirements: **Node.js 18 or higher**.

---

## Getting started

```bash
# 1. Go to the back-end folder
cd back

# 2. Install the dependencies (first time only)
npm install

# 3. Start the server
node server.js
```

Then open **http://localhost:3000** in your browser.
To see the real-time effect, open the same address in **two tabs** and add a transaction in one of them.

> The server must be restarted (Ctrl+C, then `node server.js`) every time a back-end file changes. Front-end files only need a browser refresh (Ctrl+Shift+R).

---

## Project structure

```
budget-app/
├── front/                          VIEW: what the user sees
│   ├── index.html
│   ├── style.css
│   └── main.js                     drawing functions, events, WebSocket client
│
└── back/
    ├── server.js                   starts the web server and the WebSocket server
    └── src/
        ├── models/
        │   └── TransactionModel.js     MODEL: the data and its rules (Singleton + Observable)
        ├── controllers/
        │   └── TransactionController.js  CONTROLLER: turns a message into an action
        ├── patterns/
        │   └── Observable.js           base class for the Observer pattern
        └── observers/
            └── LogObserver.js          an observer that logs each change
```

---

## How it works

The browser and the server talk through one open WebSocket connection, using small JSON messages.

### Messages sent by the browser

| Message | Meaning |
|---|---|
| `{ "type": "add", "data": { "type": "expense", "amount": 45, "category": "food", "date": "2026-12-01" } }` | add a transaction |
| `{ "type": "delete", "data": 1765432100000 }` | delete the transaction with this id |

### Messages sent by the server

| Message | Meaning |
|---|---|
| `{ "type": "list", "data": [ ... ] }` | the full, current list of transactions. Sent when a browser connects, and to **every** browser after each change. |

### The path of one action

```
1. User clicks "Add"            (browser)
2. main.js sends { type: 'add', data }
3. server.js receives it and gives it to the Controller
4. Controller calls model.add(data)
5. Model checks the amount, stores the transaction, then announces "added"
6. The observers react:
      - broadcast: the new list is sent to every connected browser
      - log: a line is printed in the terminal
7. Each browser receives the list and redraws the page
```

The browser **never changes its own data directly**. It sends a request and waits for the server's list. This keeps every tab showing exactly the same thing.

---

## Design patterns used

| Pattern | Where | What it does here |
|---|---|---|
| **MVC** | Model: `TransactionModel`. View: `front/`. Controller: `TransactionController`. | Each part has one job. The model holds data and rules, the controller routes messages, the view displays. |
| **Singleton** | `TransactionModel.getInstance()` | Guarantees only one model, so there is one single list shared by everyone. A second `new TransactionModel()` throws an error. |
| **Observer** | `Observable` (subject), `TransactionModel` (announces changes), the broadcast and `LogObserver` (observers) | The model announces "added" or "removed" without knowing who listens. New reactions are added by subscribing a new observer, without editing the model. |
| **Strategy** | the sort menu in `front/main.js` | Each way of sorting (date, amount, category) is an interchangeable function. The list uses whichever one the menu selects. |
| **Middleware** | planned for `back/src/middleware/` | A chain of small checks (logger, rate limit, JSON parsing, validation) that every WebSocket message goes through before reaching the controller. |

---

## Status

| Item | Status |
|---|---|
| Front end (form, list, totals, sort, delete) | done |
| WebSocket real-time sync | done |
| MVC (model + controller) | done |
| Singleton | done |
| Observer | done |
| Strategy (sorting) | done |
| WebSocket Middleware | **in progress** |
| Persistent storage (file or database) | planned |
| Separate budgets by code in the URL | planned |

---

## Known limitations

- **Data is stored in memory.** Restarting the server resets the list to its starting data.
- **There is one single shared budget.** Everyone who opens the app sees and edits the same list. There are no accounts and no login.
- **No access control.** Anyone who can reach the server can read and change the data. It is meant for local use and learning, not for production.

---

## Ideas for next steps

1. Finish the WebSocket middleware (logger, rate limiter, JSON parser, validator).
2. Save the data in a JSON file, then in SQLite. Only `TransactionModel` needs to change.
3. Give each user or family their own budget through a code in the URL (`/b/<code>`).
4. Add a spending limit with interchangeable rules (a second use of the Strategy pattern) and push alerts to every browser (a second use of the Observer pattern).

---

## Team

| Name | Role |
|---|---|
| _name_ | _e.g. front end_ |
| _name_ | _e.g. back end_ |
| _name_ | _e.g. documentation_ |
