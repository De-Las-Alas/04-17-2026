# GitHub Copilot Instructions for The Daily Harvest

## Project Overview
The Daily Harvest is a React + TypeScript e-commerce application for selling fresh fruit directly from orchards to consumers.

## Technology Stack & Standards
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Testing Framework**: Vitest with React Testing Library
- **Router**: React Router v6
- **Styling**: CSS modules/inline CSS
- **Node Version**: 18+ (v20.11.0 recommended)

## Code Style Guidelines

### TypeScript & React
- Use functional components with hooks (useState, useContext, useEffect)
- Always include proper TypeScript type annotations
- Use `.tsx` for component files and `.ts` for utilities
- Components should be organized in the `src/components` directory
- Utility functions should be in `src/utils` directory
- Custom hooks and context should be in `src/context` directory

### Testing Standards
- Use Vitest as the test runner
- Use React Testing Library for component testing
- Test files should be named `[ComponentName].test.tsx`
- Follow the Arrange-Act-Assert pattern
- Mock external dependencies and child components appropriately
- Use meaningful test descriptions that describe what should happen
- Aim for at least 80% code coverage

### File Structure
```
src/
├── components/      # React components
├── context/         # Context providers (CartContext, etc.)
├── utils/          # Utility functions
├── types/          # TypeScript interfaces and types
├── test/           # Test setup and utilities
├── App.tsx         # Main app component
└── main.tsx        # Entry point
```

## Testing Conventions
- Use `vi.mock()` for mocking components and modules
- Use `render()` and `screen` from React Testing Library
- Create test utilities like `renderWithCartContext()` for common setup
- Mock cart context when needed with `CartContext.Provider`
- Test both happy paths and edge cases (empty states, errors)

## Component Development Best Practices
1. Components should receive cart context via `useContext(CartContext)`
2. Always check that context exists before using it
3. Use proper event handlers (onClick, onChange, etc.)
4. Include proper imports for all dependencies
5. Use semantic HTML where possible
6. Include proper className attributes for styling

## Dependencies & Package Management
- Use npm for package management
- Keep dependencies up to date (but compatible with Node 18+)
- Document any new dependencies added
- Avoid unnecessary packages

## Code Quality Requirements
- No console.log statements in production code (use for debugging only)
- Proper error handling with try-catch where appropriate
- Use meaningful variable and function names
- Keep functions focused and modular
- Comment complex logic when necessary

## Git Conventions
- Use clear, descriptive commit messages
- Follow conventional commit format when possible (feat:, fix:, test:, etc.)
- Keep commits atomic and focused

## Running & Building
- Development server: `npm run dev` (runs on http://localhost:3000)
- Run tests: `npm test` or `npm run test:run`
- Generate coverage: `npm run test:coverage`
- Build for production: `npm run build`
- Check linting: `npm run lint`

## Security & Performance Considerations
- Validate user input before processing
- Use environment variables for sensitive data (though none currently needed)
- Optimize component re-renders where possible
- Lazy load components when dealing with large applications
- Never expose sensitive data in client-side code

## Context API Usage
- `CartContext` is the primary context for shopping cart state management
- Cart items have structure: `{ id, name, price, quantity, image, reviews, inStock }`
- Always wrap components with `CartProvider` before accessing `CartContext`

## When Generating Code
- Always generate tests alongside features
- Include TypeScript types for all function parameters and returns
- Follow the existing code patterns in the project
- Ensure generated tests pass before completion
- Use existing test patterns as templates for new tests
- Never break existing functionality when making changes
