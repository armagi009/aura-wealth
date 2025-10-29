# Aura Wealth

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/armagi009/aura-wealth)

An AI-powered wealth management platform that delivers hyper-personalized financial plans and portfolios for the mass affluent.

Aura Wealth is a next-generation, AI-powered wealth management platform designed specifically for the underserved 'mass affluent' segment. It replaces generic, one-size-fits-all robo-advisors with a deeply personal, goal-oriented experience. The core of the application is an immersive and interactive onboarding process that captures a user's unique financial DNA, life goals, values, and behavioral biases. This rich dataset is then used to generate a hyper-personalized financial plan and investment portfolio. The user dashboard is a masterpiece of clarity and motivation, visually connecting every investment decision directly to the user's aspirations—like funding a sabbatical or a child's education—and reframing success around life goals, not just market performance.

## Key Features

-   **Hyper-Personalized Onboarding:** An immersive journey to capture user goals (`Goal Fabric`), financial habits (`Financial DNA Map`), and investment psychology (`Behavioral Nudge Quiz`).
-   **Unified Financial Dashboard:** A single, clear view of a user's net worth, aggregating assets and liabilities.
-   **Goal-Oriented Portfolio Mapping:** The "Goal Bridge" visually connects investment strategies directly to specific life goals.
-   **Transparent Recommendations:** Plain-English justifications for every investment decision, building trust and clarity.
-   **AI-Powered Planning:** Utilizes a rules-based engine to generate a bespoke financial plan from user data.

## Technology Stack

-   **Frontend:** React, Vite, React Router, TypeScript
-   **UI:** Tailwind CSS, shadcn/ui, Framer Motion, Lucide React
-   **State Management:** Zustand
-   **Forms:** React Hook Form with Zod for validation
-   **Backend:** Cloudflare Workers with Hono
-   **Storage:** Cloudflare Durable Objects
-   **Runtime:** Bun

## Getting Started

Follow these instructions to get the project up and running on your local machine for development and testing purposes.

### Prerequisites

-   [Bun](https://bun.sh/) installed on your machine.
-   A [Cloudflare account](https://dash.cloudflare.com/sign-up).

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/aura-wealth.git
    cd aura-wealth
    ```

2.  **Install dependencies:**
    ```bash
    bun install
    ```

3.  **Authenticate with Cloudflare:**
    This will allow you to run the development server with access to Cloudflare services.
    ```bash
    bunx wrangler login
    ```

### Running the Development Server

To start the development server, which includes the Vite frontend and the Hono backend worker, run:

```bash
bun dev
```

The application will be available at `http://localhost:3000`.

## Project Structure

The project is organized into three main directories:

-   `src/`: Contains the frontend React application, including pages, components, hooks, and utility functions.
-   `worker/`: Contains the Cloudflare Worker backend code, built with Hono. This is where API routes and business logic reside.
-   `shared/`: Contains TypeScript types and interfaces that are shared between the frontend and the backend to ensure type safety.

## Development

### Frontend

The frontend is a standard React application built with Vite. All components are located in `src/components`, with pages in `src/pages`. We heavily utilize `shadcn/ui` for our component library.

### Backend

The backend is a Hono application running on Cloudflare Workers. API endpoints are defined in `worker/user-routes.ts`. To add a new endpoint, simply add a new route handler to this file.

Data persistence is handled by a single Cloudflare Durable Object, abstracted away by the `Entity` and `IndexedEntity` classes in `worker/core-utils.ts`. New data models should be defined as new entity classes in `worker/entities.ts`.

## Deployment

This project is designed for seamless deployment to Cloudflare's global network.

1.  **Build the application:**
    This command bundles the frontend and backend for production.
    ```bash
    bun build
    ```

2.  **Deploy to Cloudflare:**
    This command publishes your application to your Cloudflare account.
    ```bash
    bun deploy
    ```

Alternatively, you can deploy directly from your GitHub repository using the button below.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/armagi009/aura-wealth)

## License

This project is licensed under the MIT License. See the `LICENSE` file for details.