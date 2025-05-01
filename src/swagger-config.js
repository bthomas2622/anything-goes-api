const swaggerConfig = {
  definition: {
    openapi: "3.0.1",
    info: {
      title: "Node Express Math API with Swagger",
      version: "1.0.1",
      description:
        "This demo contins a Node Express API that performs math operations. The API is tested with Mocha/Chai. New endpoints and tests are generated with Copilot.",
      contact: {
        name: "Copilot",
        url: "https://github.com/features/copilot/",
        email: "copilot@email.com",
      },
    },
    cors: false,
    servers: [
      {
        // Replace with codespace url if need be. Ex. https://bthomas2622-jubilant-chainsaw-x5pxrw4g55q2996x.github.dev/
        url: "http://localhost:3000",
      },
    ],
  },
  apis: ["./src/apps.js", "./src/routes/*.js"],
};

export default swaggerConfig;