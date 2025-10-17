# robot-api

## Usage

Run the application:
```
npm run start
```

Run E2E tests:
```
npm run test:e2e
```

## API

`POST /robots`

Request body: None

Response:
  ```
  {
    "id": 1
  }
  ```

`GET /robots/:id`

Response:
  ```
  {
    "id": 1
  }
  ```

`POST /robots/:id/history`

Request body:
  ```
  {
    "x": 2,
    "y": 3,
    "orientation": "north"
  }
  ```

Response:
  ```
  {
    "id": 1,
    "robotId": 1,
    "x": 2,
    "y": 3,
    "orientation": "north",
    "createdAt": "2024-01-01T12:00:00.000Z"
  }
  ```

`GET /robots/:id/history`

Response:
  ```json
  [
    {
      "id": 1,
      "robotId": 1,
      "x": 2,
      "y": 3,
      "orientation": "north",
      "createdAt": "2024-01-01T12:00:00.000Z"
    }
  ]
  ```
