# CST3144-CW1-M00909151-BACKEND

Backend REST API server for the **CST3144 Full Stack Development** coursework (**After School Activities**), built for student ID **M00909151**.

This repo contains the Node.js and Express.js server that connects to **MongoDB Atlas** using the native MongoDB Node.js driver (without Mongoose) and serves data and images to the Vue.js frontend.

## Technologies Used
- **Node.js** (CommonJS)
- **Express.js** (`^5.3.0`)
- **MongoDB Native Driver** (`^7.10.0`) connected to **MongoDB Atlas**
- Built-in Node modules: `path` and `fs`

## Database Structure (`afterschool`)
- **`lesson` collection**: Stores the 12 after-school activity documents (`topic`, `location`, `price`, `space`, `icon`, `image`, `teacher: { firstName, lastName }`).
- **`order` collection**: Stores submitted customer orders (`name`, `phone`, `lessonIDs`, `space`, `address`, `city`, `state`, `zip`, `gift`, `method`).

## Middleware Implemented (`server.js`)
1. **JSON Body Parser (`express.json()`)**: Parses incoming JSON payloads on `POST` and `PUT` requests into `req.body`.
2. **CORS Middleware**: Sets `Access-Control-Allow-Origin: *`, allowed methods (`GET, HEAD, OPTIONS, POST, PUT`), and allowed headers so the GitHub Pages frontend can call the API. Handles `OPTIONS` preflight requests with status `200`.
3. **Logger Middleware**: Logs every incoming request to the server console in the format `[ISO-Timestamp METHOD URL - IP: ...]` before passing control via `next()`.
4. **Static Image Middleware (`/images`)**: Uses `path.join(__dirname, 'images', fileName)` and `fs.stat()` to check if the requested image exists on disk. If it is a valid file, it serves it with `res.sendFile()`; otherwise it returns a `404` JSON error.
5. **Error Handling Middleware**: Catches forwarded errors (`next(err)`), logs them, and returns a `500` JSON response.

## REST API Routes
- **`GET /`**: Root route returning a plain status message to confirm the API is running.
- **`GET /lessons`**: Queries `db.collection('lesson').find({}).toArray()` and returns all lessons as JSON.
- **`GET /search?q=...`** *(Challenge Task)*: Reads `req.query.q`, fetches lessons, and filters case-insensitively across `topic`, `location`, `price`, and `space`.
- **`POST /orders`**: Inserts `req.body` into `db.collection('order')` using `insertOne()` and responds with HTTP `201` and `{ msg: 'success', insertedId }`.
- **`PUT /lessons/:id`**: Validates the `:id` parameter using `ObjectId.isValid()`, removes `_id` from the update payload, and updates the matching lesson in MongoDB using `updateOne()` with `$set` (used after checkout to update remaining `space`).
- **`GET /enrolment/:lessonid`** *(Challenge Task)*: Loops through `order.lessonIDs` in the `order` collection to count and return the total enrolment for a given lesson ID.

## Project Structure
- `server.js` - Express server setup, all middleware functions, MongoDB Atlas connection, and REST API routes (`process.env.PORT || 3000` for Render deployment)
- `lessons.js` - Standalone database seeding script (`seedDatabase()`) that clears `lesson` and inserts the 12 initial lessons
- `package.json` - Project metadata and dependencies (`express`, `mongodb`)
- `images/` - Cover images for each of the 12 lessons

## How to Run Locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. (Optional) Seed or reset the `afterschool.lesson` collection in MongoDB Atlas:
   ```bash
   node lessons.js
   ```
3. Start the server:
   ```bash
   node server.js
   ```
4. Test the endpoints in **Postman** or a browser (e.g., `http://localhost:3000/lessons` or `/images/math.png`).
