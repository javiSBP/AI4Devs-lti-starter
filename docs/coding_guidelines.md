# Coding Guidelines for My Fullstack App

## General Guidelines
- Follow the **SOLID** principles to ensure that the code is maintainable and scalable.
- Use **Domain-Driven Design (DDD)** to structure the application around the business domain.
- Write clean, readable, and self-documenting code.
- Keep functions and methods small and focused on a single responsibility.

## Naming Conventions
- Use **camelCase** for variable and function names.
- Use **PascalCase** for class names and React components.
- Use **UPPER_SNAKE_CASE** for constants.
- File names should match the exported class or component name (e.g., `UserController.ts` for a `UserController` class).

## Folder Structure
- Organize files by feature rather than by type to promote cohesion.
- Each feature should have its own folder containing models, controllers, services, and tests.

## Testing Guidelines
- Use the **AAA** (Arrange, Act, Assert) pattern for structuring tests.
- Write unit tests for individual functions and integration tests for interactions between components.
- Ensure that tests are isolated and do not depend on external state.
- Use descriptive names for test cases to clearly indicate what is being tested.

## TypeScript Practices
- Use interfaces to define the shape of objects and enforce type safety.
- Prefer using `const` over `let` and `var` for variable declarations when possible.
- Utilize TypeScript's strict mode to catch potential issues early.

## Documentation
- Document public APIs, classes, and complex logic using comments and TypeScript's JSDoc annotations.
- Keep README files updated with setup instructions, usage, and any other relevant information.

## Version Control
- Commit changes frequently with clear, descriptive commit messages.
- Use branches for new features or bug fixes and merge them into the main branch only when complete.

## Dependencies
- Keep dependencies up to date and remove unused packages.
- Use a lock file (e.g., `package-lock.json` or `yarn.lock`) to ensure consistent installations across environments.

By following these coding guidelines, we can maintain a high standard of code quality and ensure that the project remains manageable as it grows.