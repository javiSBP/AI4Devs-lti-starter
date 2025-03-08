# My Fullstack App

This is a starter project for a fullstack application built with React for the frontend and Express for the backend, both using TypeScript. The application is designed to follow good practices such as SOLID principles, Domain-Driven Design (DDD), and the Arrange-Act-Assert (AAA) pattern for testing.

## Project Structure

The project is organized into two main parts: `frontend` and `backend`. Additionally, there is a `docs` folder for documentation and a `docker-compose.yml` file for managing the PostgreSQL database.

```
my-fullstack-app
├── backend
├── frontend
├── docker-compose.yml
├── package.json
└── docs
```

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- Docker and Docker Compose
- PostgreSQL

### Setup

1. Clone the repository:
   ```
   git clone <repository-url>
   cd my-fullstack-app
   ```

2. Install dependencies for both frontend and backend:
   ```
   cd frontend
   npm install
   cd ../backend
   npm install
   ```

3. Start the PostgreSQL server using Docker:
   ```
   docker-compose up -d
   ```

4. Start the frontend and backend applications:
   - For the frontend:
     ```
     cd frontend
     npm start
     ```
   - For the backend:
     ```
     cd backend
     npm start
     ```

### Running Tests

Both the frontend and backend projects use Vitest for testing. To run the tests:

- For the frontend:
  ```
  cd frontend
  npm test
  ```

- For the backend:
  ```
  cd backend
  npm test
  ```

## Important Files

- **docker-compose.yml**: Defines the PostgreSQL service.
- **package.json**: Contains scripts and dependencies for both frontend and backend.
- **docs/**: Contains documentation files for folder structure and coding guidelines.

## Documentation

For more detailed information on the folder structure and coding guidelines, please refer to the files in the `docs` folder:

- [Folder Structure](docs/folder_structure.md)
- [Coding Guidelines](docs/coding_guidelines.md)

## License

This project is licensed under the MIT License. See the LICENSE file for more details.