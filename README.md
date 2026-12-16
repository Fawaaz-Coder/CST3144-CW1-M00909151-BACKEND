# CST3144-CW1-M00909151-BACKEND

Backend REST API for my CST3144 Full Stack Development coursework (After School Activities). Built with Node.js, Express.js, and the native MongoDB driver connected to MongoDB Atlas.

## API Routes
- `GET /` - Basic check to see if the server is running
- `GET /lessons` - Returns all lessons from MongoDB (`afterschool.lesson`)
- `GET /search?q=...` - Searches lessons by topic, location, price, or space
- `POST /orders` - Saves a new order to MongoDB (`afterschool.order`)
- `PUT /lessons/:id` - Updates a lesson (used to update remaining spaces after checkout)
- `GET /enrolment/:lessonid` - Returns how many spaces have been booked for a lesson
- `GET /images/<filename>` - Serves lesson cover images or returns a 404 JSON error

## Files
- `server.js` - Express server, CORS, logger middleware, image middleware, and API routes
- `lessons.js` - Script to seed the initial 12 lessons into MongoDB Atlas
- `package.json` - Project dependencies (`express` and `mongodb`)
- `images/` - Lesson cover images

## How to run
1. Run `npm install`
2. (Optional, to reset data) Run `node lessons.js`
3. Run `node server.js`
