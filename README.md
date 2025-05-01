## Anything Goes API

### Demo Description

This demo contins a Node Express API that performs varous operations like math functions and JSON city data handling. The API is tested with Mocha/Chai. New endpoints and tests are generated with Copilot.

### How to Run the Demo

- Run the app using `npm start`, the app will be available at `http://localhost:3000`
- Example api endpoint: `http://localhost:3000/pow?a=1&b=b`. The paths are defined in `index.js` and the logic is defined in the directory `endpoint-utils.js`.
- The frontend capable of calling api endpoints is available at `http://localhost:3000/` and the swagger documentation (not configured for demo purposes) is available at `http://localhost:3000/api-docs/`

### Additional Resources
- [mocha documentation](https://mochajs.org/)
- [chai documentation](https://www.chaijs.com/)
- [swagger documentation](https://swagger.io/)
- [swagger-jsdoc documentation](https://www.npmjs.com/package/swagger-jsdoc)
- [swagger-ui-express documentation](https://www.npmjs.com/package/swagger-ui-express)
