# Future Wave — Monorepo (Scaffold)

This repository is a scaffold for the "Future Wave" corporate website and API.

Structure created:

- `apps/frontend` — Next.js 14 (TypeScript) frontend app
- `apps/backend` — ASP.NET Core Web API (C#)
- `packages/ui` — Shared React UI package

VS Code settings and recommended extensions were added to `.vscode` to enforce formatting and developer ergonomics.

Justification (short):

- **Prettier / ESLint**: Ensure consistent code formatting and automatic fixes on save.
- **GitLens**: Rapid historical context for enterprise code reviews.
- **C# / .NET tools**: Required for building and debugging the ASP.NET Core backend.
- **Copilot & Copilot Chat**: Accelerate developer productivity for AI and web development tasks.

Terminal commands to initialize projects locally (examples):

```bash
# Frontend (create-next-app approach)
cd apps/frontend
npx create-next@latest . --ts --experimental-app

# Backend (dotnet)
cd ../../apps/backend
dotnet new webapi -n FutureWave.Api --output .

# Root: install JS deps (use pnpm or npm)
cd /home/zallaf
pnpm install
```

Next steps: run `pnpm install` (or `npm install`) and start the frontend with `pnpm dev`.
