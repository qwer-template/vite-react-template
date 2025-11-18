# Vite React Template

A modern, production-ready React template powered by Vite, TypeScript, and Tailwind CSS.

## Features

- ⚡️ **Vite** - Lightning-fast development server and build tool
- ⚛️ **React 18** - Latest React with hooks and concurrent features
- 📘 **TypeScript** - Type-safe development with strict mode enabled
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🧪 **Vitest** - Fast unit testing with React Testing Library
- 📝 **ESLint & Prettier** - Code quality and formatting
- 🪝 **Husky & lint-staged** - Pre-commit hooks for code quality
- 🚀 **SWC** - Super-fast TypeScript/JavaScript transpiler
- 🗂️ **React Router** - Client-side routing
- 🔧 **Environment Variables** - Type-safe environment configuration

## Quick Start

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd vite-react-template
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
cp .env.example .env
```

4. Start the development server:

```bash
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173) to see your app.

## Available Scripts

| Command                | Description                      |
| ---------------------- | -------------------------------- |
| `npm run dev`          | Start development server         |
| `npm run build`        | Build for production             |
| `npm run preview`      | Preview production build locally |
| `npm run lint`         | Run ESLint                       |
| `npm run lint:fix`     | Fix ESLint errors                |
| `npm run format`       | Format code with Prettier        |
| `npm run format:check` | Check code formatting            |
| `npm run test`         | Run tests in watch mode          |
| `npm run test:ui`      | Run tests with UI                |
| `npm run test:run`     | Run tests once                   |

## Project Structure

```
vite-react-template/
├── src/
│   ├── assets/          # Static assets
│   ├── config/          # Configuration files
│   │   └── env.ts       # Environment variable config
│   ├── lib/             # Utility functions
│   │   └── utils.ts     # Helper utilities
│   ├── pages/           # Page components
│   │   ├── __tests__/   # Page tests
│   │   └── index.tsx    # Home page
│   ├── router/          # Route definitions
│   │   └── index.ts     # App routes
│   ├── test/            # Test setup
│   │   └── setup.ts     # Test configuration
│   ├── types/           # TypeScript types
│   │   ├── env.d.ts     # Environment types
│   │   └── route.ts     # Route types
│   ├── App.tsx          # Main App component
│   ├── main.tsx         # App entry point
│   ├── globals.css      # Global styles
│   └── vite-env.d.ts    # Vite types
├── public/              # Public static files
├── .husky/              # Git hooks
├── .env.example         # Environment variables template
├── .eslintrc.cjs        # ESLint configuration
├── .prettierrc          # Prettier configuration
├── tsconfig.json        # TypeScript configuration
├── vite.config.ts       # Vite configuration
├── vitest.config.ts     # Vitest configuration
└── tailwind.config.js   # Tailwind configuration
```

## Environment Variables

This template supports environment variables using Vite's built-in env system. Create a `.env` file based on `.env.example`:

```env
VITE_APP_TITLE=Vite React Template
VITE_API_BASE_URL=http://localhost:3000/api
```

Access them in your code:

```typescript
import { env } from "@/config/env";

console.log(env.app.title);
console.log(env.api.baseUrl);
```

## Adding New Routes

1. Create a new page component in `src/pages/`
2. Add the route to `src/router/index.ts`:

```typescript
import NewPage from "@/pages/NewPage";

const routes: RouteConfig[] = [
  {
    path: "/",
    component: Index,
  },
  {
    path: "/new-page",
    component: NewPage,
  },
];
```

## Testing

This template uses Vitest and React Testing Library for testing. Tests are co-located with components in `__tests__` directories.

Example test:

```typescript
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import MyComponent from "../MyComponent";

describe("MyComponent", () => {
  it("renders correctly", () => {
    render(<MyComponent />);
    expect(screen.getByText("Hello")).toBeInTheDocument();
  });
});
```

## Code Quality

This template enforces code quality through:

- **TypeScript** with strict mode
- **ESLint** for linting
- **Prettier** for formatting
- **Pre-commit hooks** that automatically lint and format staged files

Before each commit, husky will run lint-staged to ensure code quality.

## Building for Production

```bash
npm run build
```

This will:

1. Run TypeScript type checking
2. Build the app with Vite
3. Output optimized files to `dist/`

Preview the production build:

```bash
npm run preview
```

## CI/CD & Automation

This template includes GitHub Actions workflows for automation:

### Continuous Integration (CI)

The CI workflow runs on every push and pull request:

- **Linting** - Ensures code quality standards
- **Formatting checks** - Verifies code formatting with Prettier
- **Testing** - Runs all unit tests
- **Building** - Validates production build
- **Matrix testing** - Tests on Node.js 18.x and 20.x

### Deployment

The deployment workflow can automatically deploy your app to GitHub Pages:

1. Enable GitHub Pages in repository settings (Settings → Pages → Source: GitHub Actions)
2. Update `vite.config.ts` base path:
   ```typescript
   base: '/your-repo-name/',
   ```
3. Push to main branch - the deploy workflow will run automatically

### Security Audit

Runs weekly to check for:

- Security vulnerabilities in dependencies
- Outdated packages

## Deployment Options

### GitHub Pages

1. Uncomment the `base` configuration in `vite.config.ts`
2. Push to main branch
3. Your site will be available at `https://username.github.io/repo-name/`

### Vercel

```bash
npm install -g vercel
vercel
```

### Netlify

1. Connect your repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`

## Tech Stack

- [Vite](https://vitejs.dev/) - Build tool
- [React](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [React Router](https://reactrouter.com/) - Routing
- [Vitest](https://vitest.dev/) - Testing framework
- [React Testing Library](https://testing-library.com/react) - Component testing
- [ESLint](https://eslint.org/) - Linting
- [Prettier](https://prettier.io/) - Code formatting
- [Husky](https://typicode.github.io/husky/) - Git hooks
- [lint-staged](https://github.com/okonet/lint-staged) - Pre-commit linting

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
