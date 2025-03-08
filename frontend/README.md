# Frontend README

# My Fullstack App - Frontend

This is the frontend part of the My Fullstack App project, built using React and TypeScript. This document provides instructions on how to set up and run the frontend application, as well as how to execute tests.

## Getting Started

### Prerequisites

Make sure you have the following installed on your machine:

- Node.js (version 14 or higher)
- npm (comes with Node.js)
- Docker (for running the PostgreSQL server)

### Installation

1. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

### Running the Application

To start the frontend application, run the following command:

```bash
npm start
```

This will start the development server, and you can access the application at `http://localhost:3000`.

### Running Tests

To execute the tests for the frontend application, use the following command:

```bash
npm test
```

This will run the tests using Vitest.

## Folder Structure

The folder structure for the frontend is as follows:

```
frontend
├── src
│   ├── components      # Contains React components
│   ├── tests           # Contains test files
│   └── index.tsx      # Entry point of the application
├── package.json        # npm configuration file
└── tsconfig.json       # TypeScript configuration file
```

## Coding Guidelines

Please refer to the [coding guidelines](../docs/coding_guidelines.md) for best practices and coding standards to follow in this project.

## License

This project is licensed under the MIT License. See the [LICENSE](../LICENSE) file for details.