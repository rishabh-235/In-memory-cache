# In-Memory Cache Implementation with Node.js and node-cache

## Overview

This project demonstrates how to implement an efficient in-memory caching layer in a Node.js application using the `node-cache` library. The main goal is to reduce data fetch times and improve API performance by storing frequently accessed data in memory.

## Features

- Built with Node.js and Express.js
- Uses `node-cache` for in-memory caching
- Middleware to serve cached responses
- Fetches data from a remote API (https://jsonplaceholder.typicode.com/)
- Demonstrates drastic performance improvement with caching

## Project Structure

```
├── package.json
└── src/
    ├── app.js            # Express app setup
    ├── cacheservice.js   # node-cache instance and config
    ├── controller.js     # API logic and cache set
    ├── index.js          # Entry point
    ├── middleware.js     # Cache middleware
    └── router.js         # API routes
```

## How It Works

1. **API Request**: When a client requests data (e.g., `/api/v1/get-posts`), the cache middleware checks if the response is already cached.
2. **Cache Miss**: If not cached, the controller fetches data from the remote API, stores it in the cache, and returns it to the client.
3. **Cache Hit**: On subsequent requests, the middleware serves the cached data instantly, bypassing the remote API call.

## Performance Results

- **First Fetch (No Cache):**
  - Data size: 24KB
  - Time taken: **4.1 seconds**
- **Subsequent Fetch (With Cache):**
  - Time taken: **214 milliseconds**

This demonstrates a drastic reduction in response time, highlighting the effectiveness of in-memory caching for repeated data access.

## How to Run

1. Install dependencies:
   ```sh
   npm install
   ```
2. Start the server:
   ```sh
   npm start
   ```
3. Access endpoints:
   - `GET /api/v1/get-posts` - Fetch all posts (cached)
   - `GET /api/v1/get-posts/:id` - Fetch post by ID (cached)

## Author

Rishabh Gupta

## License

ISC
