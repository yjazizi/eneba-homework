# Eneba – Software Engineer Intern Homework

This project is a small web application that implements a searchable game catalog inspired by Eneba’s design.

## Tech Stack
- Frontend: React (Vite)
- Backend: Node.js (Express)
- Database: SQLite
- Styling: CSS (responsive, Eneba-inspired UI)

## Features
- Search games by name (`/list?search=<gamename>`)
- Fuzzy search support
- Sort by price (low -> high)
- Fully responsive layout
- Local game images (no external image dependencies)

## API Endpoints
- `GET /list`
- `GET /list?search=<gamename>`

## Game Data
Includes at least the required games:
- FIFA 23
- Red Dead Redemption 2
- Split Fiction

## Running the project locally

From the root folder:

```bash
npm install
npm run dev
