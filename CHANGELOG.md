# Changelog

## Codebase Rescue Refactoring Details

This document outlines the major architectural and security refactorings made to transform the legacy codebase into a production-ready application.

### 1. Refactored Flat Structure into MVC Architecture
- **What was wrong:** All code (routes, logic, DB queries, auth) was contained in a single 300+ line `routes.js` file, leading to spaghetti code and poor maintainability.
- **What is better now:** Code is strictly segregated into `routes`, `controllers`, `services`, and `models`. Routes map URLs to controllers; controllers parse requests and call services; services handle business logic and database interactions.

### 2. Addressed Global Security Vulnerabilities (MD5 to bcrypt)
- **What was wrong:** Passwords were automatically hashed using MD5, a weak algorithm vulnerable to brute force and rainbow table attacks.
- **What is better now:** Passwords are now hashed using `bcrypt` with 12 salt rounds, ensuring robust resistance against modern cryptographic attacks.

### 3. Eliminated NoSQL Injection and Mass Assignment Risks
- **What was wrong:** Input data was blindly spread into model schemas (`...req.body`) and database queries (`User.findOne({ email: req.body.email })`). This allowed NoSQL injection and unintended data overwrites (e.g., privilege escalation).
- **What is better now:** `Joi` validation middleware is strictly applied to all incoming POST/PATCH routes. Extraneous fields are stripped, and parameters are type-checked before reaching the controller.

### 4. Consolidated Authentication Middleware
- **What was wrong:** JWT verification and header extraction were duplicated across every single protected route in the application (DRY violation).
- **What is better now:** Auth verification is extracted into `auth.middleware.js`, which attaches `req.user` to the request pipeline securely and uniformly.

### 5. Transitioned from `var` and Promises to `const`/`let` and `async`/`await`
- **What was wrong:** The codebase used outdated ES5 `var` declarations and heavily nested `.then().catch()` promise chains, making the code harder to read and prone to scoping bugs.
- **What is better now:** All variables are strictly scoped with `const` and `let`. Control flow is simplified and flattened using `async/await` syntax.

### 6. Implemented Centralized Error Handling
- **What was wrong:** Each route contained its own `.catch()` block (some were completely missing), often failing silently or returning inconsistent HTTP responses upon failure.
- **What is better now:** All asynchronous controllers wrap execution in `try/catch` and forward errors to `next(err)`. A global error handler catches custom `AppError` instances (like `NotFoundError` or `UnauthorizedError`) and returns appropriate HTTP status codes.

### 7. Resolved N+1 Query Performance Bottlenecks
- **What was wrong:** Fetching user shipments triggered an N+1 query issue where the database was iteratively queried inside a `for` loop to manually join User data.
- **What is better now:** The manual loop was replaced with a single `Shipment.find().populate('userId')` call, delegating the relation joining to MongoDB/Mongoose directly and massively reducing database latency.

### 8. Enriched Codebase Documentation with JSDoc
- **What was wrong:** Functions had zero documentation regarding parameter types, return values, or potential thrown errors.
- **What is better now:** Every exported function in controllers, services, middlewares, and utilities is fully annotated with standard JSDoc tags, improving IDE intellisense and developer onboarding.
