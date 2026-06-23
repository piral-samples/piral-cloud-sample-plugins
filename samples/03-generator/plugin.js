module.exports = {
  meta: {
    name: "simple-generator",
    version: "1.0.0",
    author: "Piral Cloud Team",
    description: "Registers a simple feed generator.",
  },

  setup(service) {
    service.registerGenerator({
      id: "hello-generator",
      name: "Hello Generator",
      description: "Creates a simple JS module.",
      extension: ".js",

      steps: [
        {
          name: "title",
          description: "Gets the title",
          value: {
            type: "string",
            example: "Hello World",
          },
        },
      ],

      async generate(options) {
        const title = options?.title || "Hello World";
        return Buffer.from(`console.log(${JSON.stringify(title)});`, "utf8");
      },

      async validate(options) {
        return true;
      },
    });

    console.log("Generator plugin loaded.");
  },

  teardown(service) {
    service.unregisterGenerator("hello-generator");

    console.log("Generator plugin unloaded.");
  },
};
