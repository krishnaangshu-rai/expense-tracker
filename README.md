# Expense Tracker API

A simple Expense Tracker REST API built using Node.js, Express, PostgreSQL, and Drizzle ORM.

## Tech Stack

- Node.js
- TypeScript
- Express.js
- PostgreSQL
- Drizzle ORM
- pnpm

## Features

- Create a new expense
- Get all expenses
- Get a single expense by ID
- Update an expense
- Delete an expense
- Input validation and error handling

## Project Setup

### 1. Clone the repository

```bash
git clone https://github.com/krishnaangshu-rai/expense-tracker.git
cd expense-tracker
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/practice_db
```

Replace the database credentials with your PostgreSQL configuration.

### 4. Run database migrations

```bash
pnpm exec drizzle-kit migrate
```

### 5. Start the development server

```bash
pnpm dev
```

The API runs at:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/expenses` | Get all expenses |
| GET | `/expenses/:id` | Get one expense |
| POST | `/expenses` | Create an expense |
| PUT | `/expenses/:id` | Update an expense |
| DELETE | `/expenses/:id` | Delete an expense |

## Example Request

### Create an Expense

**POST** `/expenses`

```json
{
  "title": "Lunch",
  "amount": 250,
  "category": "Food"
}
```

## Project Structure

```text
src/
├── db/
│   ├── connection.ts
│   ├── expense-queries.ts
│   └── schema.ts
├── index.ts
└── server.ts

drizzle/
```

## Author

Krishnaangshu Rai