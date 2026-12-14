const TransactionModel = require('./src/models/TransactionModel');
const TransactionController = require('./src/controllers/TransactionController');
const LogObserver = require('./src/observers/LogObserver');
const express = require('express');
const path = require('path');
const { WebSocketServer } = require('ws');

const app = express();
app.use(express.static(path.join(__dirname, '../front')));

const server = app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});

const wss = new WebSocketServer({ server });

const model = TransactionModel.getInstance();
const controller = new TransactionController(model);

function broadcastTransactions() {
  const data = JSON.stringify({ type: 'list', data: controller.list() });
  wss.clients.forEach((client) => {
    if (client.readyState === 1) {
      client.send(data);
    }
  });
}

// Observers: they react when the model announces a change
model.subscribe({
  update() {
    broadcastTransactions();
  },
});
model.subscribe(new LogObserver());

wss.on('connection', (ws) => {
  ws.send(JSON.stringify({ type: 'list', data: controller.list() }));

  ws.on('message', (raw) => {
    const message = JSON.parse(raw.toString());
    controller.handle(message);
  });
});