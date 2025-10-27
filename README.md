# 🎬 MERN YouTube Clone

A full-stack **YouTube Clone** built using the **MERN stack** (MongoDB, Express.js, React, Node.js).  
This project demonstrates authentication, video management, channel pages, comments, likes/dislikes, and responsive design.

---

## 🚀 Features

### 🔹 Frontend (React + Vite)
- **Home Page**
  - Header with search bar & login/register buttons
  - Sidebar with categories
  - Video grid with filters
- **User Authentication**
  - Register & login with JWT authentication
  - Protected routes for logged-in users
- **Video Player Page**
  - Video playback with title, description, channel info
  - Like/Dislike buttons
  - Comment system (add/delete)
- **Channel Page**
  - Channel banner + avatar
  - List of videos per channel
  - Create & delete videos
- **Search & Filter**
  - Search videos by title
  - Filter by categories
- **Responsive Design**
  - Works on Desktop, Tablet, Mobile

### 🔹 Backend (Node.js + Express + MongoDB)
- **Authentication**
  - JWT-based login & registration
  - Password hashing with bcrypt
- **Channels**
  - Create channels with banner & avatar
  - Fetch channel details & videos
- **Videos**
  - CRUD operations
  - Like & Dislike endpoints
- **Comments**
  - Add, fetch, and delete comments
- **Database**
  - MongoDB models for Users, Channels, Videos, Comments

---

## 📂 Project Structure

```
youtube-clone/
│
├── frontend/ # React + Vite app
│ ├── src/
│ │ ├── components/ # Reusable UI components
│ │ │ ├── Header.jsx
│ │ │ ├── Sidebar.jsx
│ │ │ ├── VideoCard.jsx
│ │ │ ├── VideoGrid.jsx
│ │ │ ├── CommentSection.jsx
│ │ │ └── ProtectedRoute.jsx
│ │ ├── pages/ # App pages
│ │ │ ├── Home.jsx
│ │ │ ├── Login.jsx
│ │ │ ├── Register.jsx
│ │ │ ├── VideoPlayer.jsx
│ │ │ └── ChannelPage.jsx
│ │ ├── context/ # Auth Context for JWT
│ │ │ └── AuthContext.jsx
│ │ ├── api.js # Axios instance
│ │ ├── App.jsx # Router setup
│ │ ├── main.jsx # React entry point
│ │ └── index.css # Styles
│ ├── index.html
│ └── package.json
│
├── backend/ # Node.js + Express + MongoDB
│ ├── config/
│ │ └── db.js
│ ├── controllers/
│ │ ├── authController.js
│ │ ├── channelController.js
│ │ ├── videoController.js
│ │ └── commentController.js
│ ├── middleware/
│ │ └── authMiddleware.js
│ ├── models/
│ │ ├── User.js
│ │ ├── Channel.js
│ │ ├── Video.js
│ │ └── Comment.js
│ ├── routes/
│ │ ├── authRoutes.js
│ │ ├── channelRoutes.js
│ │ ├── videoRoutes.js
│ │ └── commentRoutes.js
│ ├── server.js
│ └── package.json
│
└── README.md
```

---

## ⚙️ Installation & Setup
1. Clone the Repository
   ```bash
   git clone https://github.com/nishandutta/youtube-clone.git
   cd youtube-clone
   
2. Install Dependencies
    - for backend
      ```bash
       cd backend
       npm install
    - for frontend
      ```bash
       cd frontend
       npm install

3. Setup Environment Variables (.env) - [in backend folder]
   ```bash
   PORT=5555
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key

4. Setup Environment Variables (.env) - [in backend folder]
   ```bash
   VITE_API_BASE=http://localhost:5000/api

5. Run the Server
   - for backend
      ```bash
       cd backend
       node server.js
    - for frontend
      ```bash
       cd frontend
       npm run dev

🧪 API Endpoints

    Auth

    POST /api/auth/register

    POST /api/auth/login

    Channels

    POST /api/channels (protected)

    GET /api/channels/:id

    Videos

    GET /api/videos

    GET /api/videos/:id

    POST /api/videos (protected)

    DELETE /api/videos/:id (protected)

    POST /api/videos/:id/like (protected)

    POST /api/videos/:id/dislike (protected)

    Comments

    GET /api/comments/:videoId

    POST /api/comments/:videoId (protected)

    DELETE /api/comments/:videoId/:commentId (protected)

