class Observable {
  #observers = new Set();

  subscribe(observer) {
    this.#observers.add(observer);
  }

  notify(event, data) {
    for (const observer of this.#observers) {
      observer.update(event, data);
    }
  }
}

module.exports = Observable;