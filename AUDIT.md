# Codebase Audit
 
## Summary
- Total smells found: 10
- Critical: 6 | High: 4 | Medium: 0
 
## Issues
 
| File | Issue | Severity | Explanation |
|------|-------|----------|-------------|
| src/routes.js | Hardcoded JWT Secret | HIGH | Hardcoded fallback JWT secret is insecure. If the env variable is missing, it silently falls back to a guessable string. |
| src/routes.js | Mass Assignment (Register) | CRITICAL | Mass assignment via spread operator allows NoSQL injection and overriding of unintended fields like role. |
| src/routes.js | MD5 password hashing | CRITICAL | MD5 is not a password hashing algorithm. Use bcrypt with 12 rounds. |
| src/routes.js | NoSQL Injection (Login) | CRITICAL | NoSQL injection vulnerability since req.body.email is not validated. An attacker can pass an object like {$gt: ""}. |
| src/routes.js | DRY Violation (Auth) | HIGH | Authentication logic is duplicated across every protected route. Extract this into a reusable middleware. |
| src/routes.js | N+1 Query Problem | HIGH | N+1 query problem. Querying the database inside a loop degrades performance. Use Mongoose .populate() or aggregation instead. |
| src/routes.js | Mass Assignment (Shipment) | CRITICAL | Mass assignment via spread operator on req.body allows clients to overwrite fields like status or userId. |
| src/routes.js | Missing Authorization | CRITICAL | Missing authorization check. Any authenticated user can delete any shipment regardless of who owns it. |
| src/routes.js | Unhandled Promise Rejection | HIGH | Missing .catch() block on Promise. Unhandled promise rejections can crash the Node.js process. |
| models/User.js | MD5 Storage in Schema | CRITICAL | Password stored as plaintext-equivalent. MD5 is fast and vulnerable to brute-force attacks. |
