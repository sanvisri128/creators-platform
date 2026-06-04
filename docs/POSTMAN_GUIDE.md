# Creator's Platform API - Postman Guide

## Setup Instructions

1. Start the backend server:

```bash
npm run dev
```

2. Ensure MongoDB is running.

3. Open Postman Desktop App.

---

## Import Collection

1. Click Import.
2. Select `Creators-Platform-API.postman_collection.json`.
3. Import the collection.

---

## Import Environment

1. Click Import.
2. Select `Local-Development.postman_environment.json`.
3. Select the environment from the top-right dropdown.

---

## Environment Variables

### baseUrl

Used as the base URL for all API requests.

Example:

```
http://localhost:5000/api
```

### authToken

Stores the JWT token returned after login.

Automatically updated by the Login request.

### postId

Stores the ID of the most recently created post.

Automatically updated by the Create Post request.

---

## Recommended Execution Order

1. Health Check
2. Register User
3. Login User
4. Get All Posts
5. Create Post
6. Update Post
7. Delete Post

---

## Authentication

Protected routes use:

```
Authorization: Bearer {{authToken}}
```

The Login request automatically saves the JWT token into the environment.

---

## Test Scripts

Postman tests validate:

* Status codes
* Successful authentication
* Token existence
* Post creation
* Update and delete operations
