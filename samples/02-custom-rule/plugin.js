module.exports = {
  meta: {
    name: "custom-rule",
    version: "1.0.0",
    author: "Piral Cloud Team",
    description: "Registers a custom rule based on a request header.",
  },

  setup(service) {
    service.registerRule("hasHeader", (req, flag) => {
      const headerName = flag.value;

      if (typeof headerName !== "string") {
        return false;
      }

      const headerValue = req.headers?.[headerName.toLowerCase()];
      return typeof headerValue === "string" && headerValue.length > 0;
    });

    console.log("Custom rule plugin loaded.");
  },

  teardown(service) {
    service.unregisterRule("hasHeader");

    console.log("Custom rule plugin unloaded.");
  },
};
