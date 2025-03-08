# Project Folder Structure

This document provides an overview of the folder structure for the `my-fullstack-app` project, which consists of a frontend React application and a backend Express server, both implemented in TypeScript.

## Root Directory

- **my-fullstack-app/**
  - This is the root directory of the project. It contains the overall configuration files and directories for both the frontend and backend applications.

### Backend Directory

- **backend/**
  - This directory contains all the files related to the backend Express server.

  - **src/**
    - This is the source directory for the backend application.
    
    - **controllers/**
      - Contains controller files that handle incoming requests and responses.
      - **index.ts**: Exports the main controller class.

    - **models/**
      - Contains data model definitions used in the application.
      - **index.ts**: Exports the data models.

    - **routes/**
      - Contains route definitions for the application.
      - **index.ts**: Exports a function to set up the routes.

    - **services/**
      - Contains service files that encapsulate business logic.
      - **index.ts**: Exports the main service class.

    - **tests/**
      - Contains test files for the backend application.
      - **example.test.ts**: A sample test file using Vitest.

    - **app.ts**
      - The entry point of the backend application, where the Express app is instantiated and middleware/routes are set up.

  - **package.json**
    - The configuration file for npm in the backend project, listing dependencies and scripts.

  - **tsconfig.json**
    - The TypeScript configuration file for the backend, specifying compiler options and files to include.

  - **README.md**
    - Documentation specific to the backend, including setup instructions and usage.

### Frontend Directory

- **frontend/**
  - This directory contains all the files related to the frontend React application.

  - **src/**
    - This is the source directory for the frontend application.

    - **components/**
      - Contains React component files.
      - **App.tsx**: Exports the main App component of the React application.

    - **tests/**
      - Contains test files for the frontend application.
      - **App.test.tsx**: A sample test file using Vitest.

    - **index.tsx**
      - The entry point of the React application, rendering the main component.

  - **package.json**
    - The configuration file for npm in the frontend project, listing dependencies and scripts.

  - **tsconfig.json**
    - The TypeScript configuration file for the frontend, specifying compiler options and files to include.

  - **README.md**
    - Documentation specific to the frontend, including setup instructions and usage.

### Other Files

- **docker-compose.yml**
  - Defines the services for the PostgreSQL server, allowing it to be started with Docker.

- **package.json**
  - The configuration file for npm at the root level, listing dependencies and scripts for both the frontend and backend projects.

- **README.md**
  - The main documentation for the project, including how to start the application, how to execute tests, and other important information.

- **docs/**
  - Contains documentation files related to the project.
  
  - **folder_structure.md**
    - This file, providing an overview of the project's folder structure.

  - **coding_guidelines.md**
    - Outlines coding standards and best practices to follow in the project.