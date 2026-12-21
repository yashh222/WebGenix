# WebGenix — AI-Powered Web App Builder

WebGenix is a full-stack web application that allows users to generate, preview, iterate on, and export front-end web applications using natural language prompts powered by the Google Gemini API.

Built with React (Vite) on the front end and Node.js (Express) with MongoDB on the back end.

---

## Key Features

- **Prompt-to-Code Generation**: Input plain English descriptions to generate complete single-page web applications (HTML, CSS, and JavaScript).
- **Live Interactive Sandbox**: Real-time sandboxed iframe preview of generated web applications.
- **Iterative Refinement**: Conversational AI assistant context allowing you to modify and add features to existing generated apps.
- **Version History**: Automatic snapshotting of generated code versions with easy rollback.
- **Project Management**: Personal dashboard to create, view, rename, and manage stored web projects.
- **Authentication**: JWT-based user signup and login with secure password hashing.

---

## Tech Stack

### Frontend
- **Framework**: React 19 + Vite
- **Routing**: React Router v7
- **HTTP Client**: Axios
- **Styling**: Modern Vanilla CSS (Custom design system with CSS variables)

### Backend
- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js (v5)
- **Database**: MongoDB with Mongoose ORM
- **AI Integration**: `@google/genai` (Google Gemini 1.5/Flash SDK)
- **Security**: JSON Web Tokens (`jsonwebtoken`), `bcryptjs` for password hashing, `cors` middleware

---

## Project Structure

```text
ai_powered_web_app_builder/
├── client/                 # React Frontend (Vite)
│   ├── src/
│   │   ├── components/    # Reusable UI components (Navbar, Editor, LivePreview, Chat)
│   │   ├── context/       # Auth and Toast notification context providers
│   │   ├── pages/         # LandingPage, LoginPage, DashboardPage, BuilderPage
│   │   ├── services/      # Axios API client and auth service helpers
│   │   └── styles/        # Page and component stylesheet modular CSS
│   ├── index.html
│   └── vite.config.js
│
├── server/                 # Express Backend API
│   ├── src/
│   │   ├── config/        # MongoDB connection configuration
│   │   ├── controllers/   # Auth, Project, and Code Generation request handlers
│   │   ├── middleware/    # JWT authentication & global error handling
│   │   ├── models/        # User and Project Mongoose schemas
│   │   ├── routes/        # API endpoint routes
│   │   └── services/      # Gemini AI integration and prompt engineering logic
│   └── server.js          # Main Express server entry point
│
└── .gitignore              # Repository gitignore configuration
```

---

## Getting Started

### Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **MongoDB**: A running local instance or MongoDB Atlas connection URI
- **Gemini API Key**: Obtainable from [Google AI Studio](https://aistudio.google.com/)

---

### Installation & Local Setup

1. **Clone the Repository**
   ```bash
   git clone https://github.com/yashh222/webgenix-web-builder.git
   cd webgenix-web-builder
   ```

2. **Configure Environment Variables**

   Create a `.env` file inside the `server/` folder:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRES_IN=7d
   GEMINI_API_KEY=your_google_gemini_api_key
   CLIENT_URL=http://localhost:5173
   ```

   *(Optional)* Create a `.env` file inside the `client/` folder if running backend on a non-default URL:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

3. **Install Dependencies**

   Install backend packages:
   ```bash
   cd server
   npm install
   ```

   Install frontend packages:
   ```bash
   cd ../client
   npm install
   ```

4. **Run Development Servers**

   In one terminal, start the Express server:
   ```bash
   cd server
   npm run dev
   ```

   In a second terminal, start the Vite React client:
   ```bash
   cd client
   npm run dev
   ```

   Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## API Endpoints

### Authentication (`/api/auth`)
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/auth/register` | Create a new user account | No |
| `POST` | `/api/auth/login` | Authenticate user & return JWT token | No |
| `GET` | `/api/auth/me` | Fetch authenticated user details | Yes |
| `POST` | `/api/auth/logout` | Log out user | No |

### Projects (`/api/projects`)
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/projects` | List all projects belonging to user | Yes |
| `POST` | `/api/projects` | Create a new project workspace | Yes |
| `GET` | `/api/projects/:id` | Fetch specific project details & code | Yes |
| `DELETE` | `/api/projects/:id` | Delete a project | Yes |

### AI Generation (`/api/generate`)
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/generate` | Generate or update code for a project via Gemini | Yes |

---

## Deployment Notes (Render)

WebGenix is configured for deployment on [Render](https://render.com/):

- **Backend Service**: Deploy `server/` directory as a **Web Service** (`Node` runtime, build command: `npm install`, start command: `npm start`).
- **Frontend Service**: Deploy `client/` directory as a **Static Site** (build command: `npm install && npm run build`, publish directory: `dist`, with a SPA rewrite rule `/*` $\rightarrow$ `/index.html`).

---

## License

This project is licensed under the ISC License.
