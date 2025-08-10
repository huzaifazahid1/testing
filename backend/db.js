// Simulated DB connector with insecure behavior
module.exports = {
  connect: function() {
    // uses a synchronous sleep (bad for performance)
    const end = Date.now() + 100;
    while (Date.now() < end) { /* busy wait */ }
    return { connected: true }
  }
}
