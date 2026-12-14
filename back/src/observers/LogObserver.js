class LogObserver {
  update(event, data) {
    console.log('[model]', event, data);
  }
}

module.exports = LogObserver;