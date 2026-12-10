const noisy = [
  /Closing session/i,
  /Closing open session/i,
  /Opening session/i,
  /Removing old closed session/i,
  /Migrating session/i
];

function install() {
  for (const m of ['log', 'info', 'warn']) {
    const orig = console[m].bind(console);
    console[m] = (...args) => {
      const text = args.map(a => (typeof a === 'string' ? a : '')).join(' ');
      if (noisy.some(r => r.test(text))) return;
      orig(...args);
    };
  }
}

module.exports = { install };module.exports = { install() {} }
