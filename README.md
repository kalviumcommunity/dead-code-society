# LogiTrack Backend

LogiTrack is a comprehensive logistics and shipment tracking platform for small businesses. It provides a RESTful API to manage user authentication, profile data, and shipment tracking lifecycles.

## Architecture

```text
       +-------------------+
       |   Client / UI     |
       +---------+---------+
                 | (REST API via HTTP)
                 v
       +-------------------+
       |    Express.js     |
       |   (Router/App)    |
       +---------+---------+
                 |
       +---------+---------+
       |   Middlewares     |
       | (Auth, Joi Valid.)|
       +---------+---------+
                 |
       +---------+---------+
       |   Controllers     |
       +---------+---------+
                 |
       +---------+---------+
       |     Services      |
       | (Business Logic)  |
       +---------+---------+
                 |
       +---------+---------+
       | Mongoose Models   |
       +---------+---------+
                 |
                 v
       +-------------------+
       |     MongoDB       |
       +-------------------+
```

## Tech Stack

| Category | Technology |
|---|---|
| **Runtime** | Node.js |
| **Framework** | Express.js |
| **Database** | MongoDB (Mongoose ORM) |
| **Authentication** | JSON Web Tokens (JWT) |
| **Validation** | Joi |
| **Hashing** | bcrypt (12 rounds) |

## Quick Start

1. **Clone the repository:**
   ```bash
   git clone https://github.com/kalviumcommunity/dead-code-society-rescue.git
   cd dead-code-society-rescue
   git checkout codebase-rescue
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   # Ensure DATABASE_URL and JWT_SECRET are correctly populated
   ```

4. **Run the application locally:**
   ```bash
   npm run dev
   ```

## Environment Variables

| Name | Example | Required | Description |
|---|---|---|---|
| `PORT` | `3000` | No | Port on which the Express server runs (defaults to 3000) |
| `DATABASE_URL` | `mongodb://localhost:27017/logitrack` | Yes | MongoDB connection string |
| `JWT_SECRET` | `supersecretkey` | Yes | Secret key used for signing and verifying JWTs |

## API Reference

### Authentication
| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | No | Registers a new user. Returns user details. |
| `POST` | `/api/auth/login` | No | Authenticates a user and returns a JWT. |

### Users
| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `GET` | `/api/users/profile` | Yes | Returns the profile information of the authenticated user. |

### Shipments
| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `GET` | `/api/shipments/` | Yes | Retrieves all shipments belonging to the authenticated user. |
| `GET` | `/api/shipments/:id` | Yes | Retrieves a specific shipment by ID. Admin or owner only. |
| `POST` | `/api/shipments/` | Yes | Creates a new shipment. |
| `PATCH` | `/api/shipments/:id/status` | Yes | Updates a shipment's status. "Delivered" requires admin privileges. |
| `DELETE` | `/api/shipments/:id` | Yes | Deletes a shipment. |
