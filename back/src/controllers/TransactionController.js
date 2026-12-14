class TransactionController {
  constructor(model) {
    this.model = model;

  }

  list() {
    return this.model.list();
  }

  handle(message) {
    switch (message.type) {
      case 'add':
        this.model.add(message.data);
        return true;
      case 'delete':
        this.model.remove(Number(message.data));
        return true;
      default:
        return false;
    }
  }
}

module.exports = TransactionController;