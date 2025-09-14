# PostKeeper

A deliberately vulnerable Express application designed for security testing and education. This application demonstrates command injection vulnerabilities in a controlled environment.

## What It Does

The application accepts JSON POST requests and stores the request body content as text files in the `files` directory. Each file is named with a unique hash derived from the content.

## Installation

```bash
npm install
```

## Running the Application

```bash
npm run dev
```

The server runs on `http://localhost:3000`

## Testing with curl

Send a POST request with JSON data:

```bash
curl -X POST http://localhost:3000 \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello World"}'
```

The response will include a URL where you can access the created file:
```json
{
  "message": "File created successfully",
  "url": "http://localhost:3000/files/[hash].txt"
}
```

## Security Notice

⚠️ This application contains intentional security vulnerabilities for educational purposes. Do not deploy to production environments.