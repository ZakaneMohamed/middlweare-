const Observable = require('../patterns/Observable');

class TransactionModel extends Observable {
  static #instance = null;

  constructor() {
    super();
    if (TransactionModel.#instance) {
      throw new Error('Use TransactionModel.getInstance()');
    }
    TransactionModel.#instance = this;

    this.transactions = [
      { id: 1, type: 'income', amount: 1000, category: 'salary', date: '2026-11-01' }
    ];
  }

  static getInstance() {
    return TransactionModel.#instance || new TransactionModel();
  }

  list() {
    return this.transactions;
  }

  add(data) {
    const amount = Number(data.amount);

    if (isNaN(amount) || amount <= 0) {
      return null;
    }

    const transaction = {
      id: Date.now(),
      amount: amount,
      category: data.category,
      date: data.date,
      type: data.type,
    };

    this.transactions.push(transaction);
    this.notify('added', transaction);
    return transaction;
  }

  remove(id) {
    this.transactions = this.transactions.filter((tx) => tx.id !== id);
    this.notify('removed', id);
  }
}

module.exports = TransactionModel;