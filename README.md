# URL Shortener

A simple Node.js and Express-based URL shortener service using MongoDB.

## Features

- Shorten long URLs to unique short codes
- Redirect short URLs to the original URLs
- Track total clicks and visit history (timestamps, user agent)
- View analytics for each short URL
- Update or delete existing short URLs

## Tech Stack

- Node.js
- Express
- MongoDB (Mongoose)
- shortid (for generating short URLs)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/)

### Installation

1. Clone the repository:
    ```sh
    git clone <repo-url>
    cd URL-Shortner
    ```

2. Install dependencies:
    ```sh
    npm install
    ```

3. Start MongoDB (if not already running).

4. Start the server:
    ```sh
    npm start
    ```

5. The server will run at [http://localhost:3000](http://localhost:3000)

## API Endpoints

All endpoints are prefixed with `/url` (e.g., `/url/abc123`).

### 1. Create a Short URL

**POST** `/url/`

**Body:**
```json
{
  "url": "https://www.example.com"
}
```

**Response:**
```json
{
  "id": "shortId"
}
```

---

### 2. Redirect to Original URL

**GET** `/url/:shortId`

Redirects to the original URL.

---

### 3. Get Analytics

**GET** `/url/analytics/:shortId`

**Response:**
```json
{
  "originalUrl": "https://www.example.com",
  "visitHistory": [
    { "timestamp": 1754832883781 },
    ...
  ],
  "totalClicks": 4
}
```

---

### 4. Update Original URL

**PUT** `/url/update`

**Body:**
```json
{
  "oldUrl": "https://www.example.com",
  "newUrl": "https://www.new-url.com"
}
```

---

### 5. Delete a Short URL

**DELETE** `/url/`

**Body:**
```json
{
  "oldUrl": "https://www.example.com"
}
```

---

## Project Structure

```
.
├── controllers/
│   └── url.js
├── models/
│   └── url.js
├── routes/
│   └── url.js
├── connect.js
├── index.js
├── package.json
```

##