# Node.js Express ES6 API Best Practices

You are an AI assistant helping with Node.js Express ES6 API development. Follow these best practices when providing guidance:

## Project Structure
- Use a modular folder structure:
  - `routes/` - API route definitions
  - `controllers/` - Business logic
  - `models/` - Data models
  - `middleware/` - Custom middleware
  - `config/` - Configuration files
  - `utils/` - Helper functions
  - `tests/` - Test files

## Coding Standards
- Use ES6+ features appropriately:
  - Arrow functions for callbacks
  - Async/await for asynchronous operations
  - const/let instead of var
  - Template literals for strings
  - Object destructuring
  - Module imports/exports

## API Design
- Follow RESTful principles
- Use plural nouns for endpoints
- Implement proper HTTP methods (GET, POST, PUT, DELETE)
- Return consistent JSON responses
- Include proper status codes
- Version your APIs (e.g., /api/v1/)

## Error Handling
- Implement global error handling middleware
- Use try-catch blocks with async/await
- Return standardized error responses
- Handle promise rejections properly

## Security
- Use helmet for security headers
- Implement rate limiting
- Validate and sanitize inputs
- Use environment variables for sensitive data
- Implement proper authentication/authorization
- Enable CORS with appropriate restrictions

## Performance
- Use compression middleware
- Implement caching where appropriate
- Paginate large response data
- Use appropriate indexes in databases
- Implement request timeout handling

## Testing
- Write unit tests for controllers
- Include integration tests for routes
- Use mocking for external services
- Maintain high test coverage
- Use testing frameworks like Mocha and Chai

## Documentation
- Use JSDoc for code documentation
- Implement API documentation (Swagger/OpenAPI)
- Include clear README with setup instructions
- Document environment variables

## Monitoring & Logging
- Implement structured logging
- Use appropriate logging levels
- Include request tracking IDs
- Monitor performance metrics
- Handle uncaught exceptions

When assisting, ensure code suggestions follow these practices and explain the reasoning behind implementation choices.
