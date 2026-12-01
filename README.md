# Mirrorme

Mirrorme is a social media learning project inspired by Twitter/X’s layout. I’m building it to practice full-stack development with the MERN stack and learn how the frontend, API, and database work together.

This is an independent educational project and is not affiliated with Twitter or X.

<img width="1920" height="1019" alt="Screenshot (83)" src="https://github.com/user-attachments/assets/6fc81f1a-a791-4868-9297-e8c0161286eb" />



## Features

- User registration and login
- User profiles with profile and cover images
- Create and view posts
- Like and comment on posts
- Follow and unfollow users
- Notifications
- Image uploads with Cloudinary

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, DaisyUI
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Authentication:** JSON Web Tokens and cookies
- **Data fetching:** TanStack Query
- **Image storage:** Cloudinary

## Getting Started

### Requirements

- Node.js and npm
- A MongoDB connection string
- A Cloudinary account for image uploads

### Configure environment variables

Create a `.env` file in the project root:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
