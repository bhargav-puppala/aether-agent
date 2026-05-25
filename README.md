# Aether

Aether is a minimal, desktop-style AI assistant built with React, TypeScript, Vite, TailwindCSS, and the Gemini API.

## Features

- Clean dark chat interface
- Gemini-powered assistant replies
- Manual tool calling for time, Wikipedia summaries, and calculations
- Markdown rendering for assistant responses
- Responsive layout with quick action chips

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local environment file:

   ```bash
   copy .env.example .env
   ```

3. Add your Gemini API key to `.env`:

   ```bash
   VITE_GEMINI_API_KEY=your_api_key_here
   ```

4. Start the app:

   ```bash
   npm run dev
   ```

## Notes

- The app runs entirely in the browser.
- Tool calling is handled manually in the client, so no backend is required.
- Wikipedia requests use the public REST summary endpoint.

## Build

```bash
npm run build
```
