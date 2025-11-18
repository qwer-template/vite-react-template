# Contributing to Vite React Template

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to this project.

## Code of Conduct

Please be respectful and considerate of others. We aim to foster an inclusive and welcoming community.

## Getting Started

1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/your-username/vite-react-template.git
   cd vite-react-template
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a new branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

1. Make your changes
2. Run tests:
   ```bash
   npm run test
   ```
3. Run linter:
   ```bash
   npm run lint
   ```
4. Format your code:
   ```bash
   npm run format
   ```
5. Build to ensure no errors:
   ```bash
   npm run build
   ```

## Commit Guidelines

We follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` - A new feature
- `fix:` - A bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

Examples:

```bash
git commit -m "feat: add dark mode toggle"
git commit -m "fix: resolve routing issue on refresh"
git commit -m "docs: update installation instructions"
```

## Pull Request Process

1. Update the README.md with details of changes if applicable
2. Ensure all tests pass and code is properly formatted
3. Update documentation for any new features
4. Fill out the Pull Request template completely
5. Wait for review and address any feedback

## Code Style

- Use TypeScript for all new code
- Follow the existing code style
- Use meaningful variable and function names
- Add comments for complex logic
- Write tests for new features

## Testing

- Write unit tests for new features
- Ensure all tests pass before submitting PR
- Aim for good test coverage

```bash
# Run tests
npm run test

# Run tests with coverage
npm run test:run
```

## Running the Development Server

```bash
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173) to see your changes.

## Questions?

Feel free to open an issue if you have questions or need help!
