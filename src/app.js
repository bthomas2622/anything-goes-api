import express from 'express';
// Import swagger
import swaggerUi from 'swagger-ui-express';
import swaggerJsDoc from 'swagger-jsdoc';
import swaggerConfig from './swagger-config.js';
// Import routes
import routes from './routes/index.js';

const app = express();

app.use(express.json());
app.use(express.static('public'));

// Swagger setup
const specs = swaggerJsDoc(swaggerConfig);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

// Register all routes
app.use('/', routes);

// Start the server
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});