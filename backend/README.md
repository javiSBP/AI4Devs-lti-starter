# Backend README.md

# Backend Documentation

## Overview

This is the backend part of the fullstack application built with TypeScript and Express. It serves as the API layer for the application, handling requests and responses, and interacting with the PostgreSQL database.

## Prerequisites

- Node.js (version 14 or higher)
- PostgreSQL (running via Docker)

## Getting Started

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd my-fullstack-app/backend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Set up the PostgreSQL database:**

   Make sure you have Docker installed and running. Then, navigate to the root of the project and run:

   ```bash
   docker-compose up -d
   ```

   This will start the PostgreSQL server as defined in the `docker-compose.yml` file.

4. **Run the application:**

   To start the backend server, use the following command:

   ```bash
   npm run start
   ```

   The server will be running on `http://localhost:3000` by default.

## Running Tests

To execute the tests for the backend, run:

```bash
npm run test
```

This will run all the tests located in the `src/tests` directory using Vitest.

## Folder Structure

- **src/**: Contains the source code for the backend application.
  - **controllers/**: Contains the request handling logic.
  - **models/**: Contains the data models.
  - **routes/**: Contains the route definitions.
  - **services/**: Contains business logic and services.
  - **tests/**: Contains test files for the backend.
  - **app.ts**: The entry point of the application.

## Coding Guidelines

Please refer to the [coding guidelines](../docs/coding_guidelines.md) for best practices and coding standards to follow in this project.

## License

This project is licensed under the MIT License. See the [LICENSE](../LICENSE) file for details.