# API Documentation - Blog Application

Base URL: `http://localhost:8000/api`

## Authentication

### Sign Up
- **URL**: `/signup`
- **Method**: `POST`
- **Payload**:
  ```json
  {
    "name": "Full Name",
    "email": "user@example.com",
    "password": "password123",
    "image": "Optional File (image/jpeg,png)"
  }
  ```
- **Response**: `200 OK` with `access_token` and `user` object.

### Login
- **URL**: `/login`
- **Method**: `POST`
- **Payload**:
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```
- **Response**: `200 OK` with `access_token`.

---

## Posts (Protected)
*All subsequent requests require `Authorization: Bearer <token>` header.*

### List Posts
- **URL**: `/posts`
- **Method**: `GET`
- **Response**: List of posts with author and tags.

### Create Post
- **URL**: `/posts`
- **Method**: `POST`
- **Payload**:
  ```json
  {
    "title": "Post Title",
    "body": "Post content...",
    "tags": ["tag1", "tag2"]
  }
  ```
- **Response**: `201 Created`.

### Update Post
- **URL**: `/posts/{id}`
- **Method**: `PUT/PATCH`
- **Note**: Only the author can update their post.

### Delete Post
- **URL**: `/posts/{id}`
- **Method**: `DELETE`
- **Note**: Only the author can delete their post (Soft Delete).

---

## Comments (Protected)

### Add Comment
- **URL**: `/posts/{post_id}/comments`
- **Method**: `POST`
- **Payload**: `{"body": "Comment text"}`

### Delete Comment
- **URL**: `/comments/{id}`
- **Method**: `DELETE`
- **Note**: Only the author can delete their comment.
