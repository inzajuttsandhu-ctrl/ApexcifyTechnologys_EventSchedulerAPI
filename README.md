# Event Scheduler API

A RESTful API built with Node.js and Express for scheduling and managing events.

## 📌 Features
- ✅ GET /events - List all events (sorted by date)
- ✅ POST /events - Create a new event
- ✅ Date validation (no past dates allowed)
- ✅ Professional MVC folder structure

## 🛠️ Tech Stack
- Node.js
- Express.js
- Thunder Client / Postman

## 🚀 API Endpoints

### GET /events
Returns all events sorted by date.

### POST /events
Create a new event.

**Request Body:**
```json
{
    "title": "AI Workshop",
    "date": "2026-04-15", 
    "description": "Learning AI concepts"
}
