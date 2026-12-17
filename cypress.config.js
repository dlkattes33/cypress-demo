const { defineConfig } = require("cypress");

module.exports = defineConfig({
  reporter: 'junit',
  reporterOptions: {
    mochaFile: 'cypress/results/results-[hash].xml',
    toConsole: false
  },
  e2e: {
    setupNodeEvents(on, config) {
  on('task', {
    echo(message) {
      console.log(message ?? 'Echo task executed');
      return message ?? null;
    }
  });

  return config;
}
  },
});