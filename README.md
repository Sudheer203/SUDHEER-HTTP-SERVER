# Sudheer-HTTP-Server

A simple HTTP server built using Node.js that handles multiple routes and returns different types of responses such as HTML, JSON, UUID, custom HTTP status codes, and delayed responses.

## Project Goal

The goal of this project is to understand how HTTP servers work and how different types of responses are handled using Node.js.

## Technologies Used

- Node.js
- HTTP module
- uuid package

## Project Setup

### 1. Make project directory

```bash
mkdir sudheer-http-server
```

### 2. Navigate to the project directory

```bash
cd sudheer-http-server
```
### Initialize Project

```
npm init -y
```

### 3. Install dependencies

```bash
npm install uuid@8
```

### 4. Start the server

```bash
node server.js
```

Server will run at:

```
http://localhost:3000
```

---

# API Routes

## 1. HTML Response

**Route**

```
GET /html
```

**Description**

Returns an HTML page with a quote by Martin Fowler.

Example:

```
http://localhost:3000/html
```

---

## 2. JSON Response

**Route**

```
GET /json
```

**Description**

Returns a JSON object containing slideshow information.

Example:

```
http://localhost:3000/json
```

---

## 3. UUID Generator

**Route**

```
GET /uuid
```

**Description**

Generates and returns a UUID version 4.

Example:

```
http://localhost:3000/uuid
```

Example Response:

```json
{
  "uuid": "14d96bb1-5d53-472f-a96e-b3a1fa82addd"
}
```

---

## 4. Custom Status Code

**Route**

```
GET /status/{status_code}
```

**Description**

Returns a response with the specified HTTP status code.

Examples:

```
http://localhost:3000/status/200
http://localhost:3000/status/400
http://localhost:3000/status/500
```

---

## 5. Delayed Response

**Route**

```
GET /delay/{seconds}
```

**Description**

The server waits for the given number of seconds before sending a response.

Example:

```
http://localhost:3000/delay/3
```

The server will respond after **3 seconds**.

---

# Example Endpoints

| Endpoint           | Description                |
| ------------------ | -------------------------- |
| `/html`            | Returns HTML page          |
| `/json`            | Returns JSON data          |
| `/uuid`            | Generates UUID             |
| `/status/{code}`   | Returns custom HTTP status |
| `/delay/{seconds}` | Sends delayed response     |

---
