# Travel Library Prototype

Travel Library is an interactive web app that allows users to 
turn their travel photos and memories into personalized 
digital storybooks.

## Prerequisites

Make sure you have the following installed:

- Node.js (version compatible with the project's Next.js version)
  https://nodejs.org/
- pnpm

After installing Node.js, you can install pnpm by running:

```bash
npm install -g pnpm
```

## Installation

Clone or download this GitHub repository.

Open a terminal and navigate to the project folder. 
Then install the dependencies:

```bash
pnpm install
```

## Run Locally

Start the development server:

```bash
pnpm dev
```

Open the following URL in your browser:

- **Final prototype (recommended):**
  http://localhost:3000/demo/
- Standard app view:
  http://localhost:3000/

If port 3000 is unavailable, use the URL shown in
your terminal and add `/demo/` to the end.

Keep the terminal running while using the app.

## API Keys and Configuration

No API keys, database setup, environment variables,
or additional configuration are required.

## Core Features

- Interactive digital storybooks with page-flipping
- Customizable photo and text editing
- Page layouts, fonts, and themes
- Interactive travel map
- Library search and draft management
- JPEG export

## Build (Optional)

To check TypeScript and generate a production build:

```bash
pnpm typecheck
pnpm build
```

The project uses a static Next.js export and unoptimized
images so it can be published to static hosting.
