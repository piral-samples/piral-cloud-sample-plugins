module.exports = {
  meta: {
    name: "hello-world",
    version: "1.0.0",
    author: "Piral Cloud Team",
    description: "A minimal Feed Service plugin example.",
  },

  setup(service) {
    console.log("Hello World plugin loaded.");
  },

  teardown(service) {
    console.log("Hello World plugin unloaded.");
  },
};
