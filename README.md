# WebGenix — AI-Powered Web App Builder

WebGenix is a full-stack web application for creating small web apps from plain-language prompts. Users can create projects, ask AI to generate or refine a single-page app, preview the result, inspect the HTML, and download it.

## 1. Project name and description

**Project:** WebGenix — AI-Powered Web App Builder

The application gives users a chat-based workspace for turning an idea into a self-contained HTML page with embedded CSS and JavaScript. Projects, generated code, and conversation messages are stored so users can return to their work later.

## 2. Features and functionality

- Create an account and sign in with email and password.
- Keep a JWT-based login session in the browser.
- Create, list, rename, open, and delete personal projects.
- Describe a new app or request changes through a chat interface.
- Send the prompt and recent conversation context to the AI provider.
- Save generated code and prior code snapshots with the project.
- Preview generated apps in a sandboxed iframe.
- View and edit generated HTML in the code panel and download it as an HTML file.

## 3. Technologies used

### Client

- React 19 and React DOM
- Vite 6
- React Router 7
- Axios for HTTP requests
- `js-cookie` for the JWT cookie
- Vanilla CSS

### Server

- Node.js with ES modules
- Express 5
- MongoDB with Mongoose
- Groq SDK, using the `openai/gpt-oss-120b` model
- `jsonwebtoken` for JWTs
- `bcryptjs` for password hashing
- `dotenv` and `cors`

## 4. Application architecture and flow

### Architecture image

> **Architecture image placeholder:** Add the architecture image here when it is available. For example: `![WebGenix application architecture](docs/architecture.png)`

### Request flow

```mermaid
flowchart LR
    U[User] --> C[React client<br/>Pages and components]
    C -->|HTTP request and JWT| A[Express API]
    A --> R[Routes and controllers]
    R --> S[Server services]
    S --> DB[(MongoDB<br/>Users and projects)]
    S -->|Code generation| AI[Groq AI]
    DB --> S
    AI --> S
    S -->|JSON response| C
    C --> V[Update project view<br/>or show app preview]
```

### Main folders

```text
client/src/pages/       Landing, login, dashboard, and builder screens
client/src/components/  Reusable interface components
client/src/context/     Authentication state and toast notifications
client/src/services/    Client API and request helpers
client/src/styles/      Page styles

server/src/routes/      API endpoint definitions
server/src/controllers/ Request validation and responses
server/src/services/    Authentication, projects, and AI generation
server/src/models/      MongoDB user and project schemas
server/src/config/      MongoDB and Groq setup
server/src/middleware/  JWT authentication and error handling
server/src/utils/       JWT and generated-response helpers
```

## 5. Setup and installation instructions

### Prerequisites

- Node.js and npm
- A MongoDB database, local or MongoDB Atlas
- A Groq API key

### Install dependencies

Clone the repository, then install the server and client packages in their own folders:

```bash
git clone https://github.com/yashh222/webgenix-web-builder.git
cd webgenix-web-builder

cd server
npm install

cd ../client
npm install
```

### Configure environment variables

Create `server/.env` with your own values:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
GROQ_API_KEY=your_groq_api_key
CLIENT_URL=http://localhost:5173
```

The client defaults to the same-origin `/api` path, which works with the Docker Nginx proxy. For local development, optionally create `client/.env` to point directly to a different API origin (with or without the `/api` suffix):

```env
VITE_API_URL=http://localhost:5000/api
```

Keep real secrets out of source control. The server reads `GROQ_API_KEY`; it does not use a Gemini key.

## 6. Instructions to run the application

Start the server in one terminal:

```bash
cd server
npm run dev
```

Start the client in a second terminal:

```bash
cd client
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`. The server connects to MongoDB before listening, so check `MONGODB_URI` if it fails to start. The server API defaults to `http://localhost:5000`.

For a production client build, run `npm run build` from `client/`; Vite writes the build to `client/dist/`. The server can be started with `npm start` from `server/`.

### Run with Docker Compose

Install Docker Desktop (or Docker Engine with the Compose plugin), then create the root environment file:

```bash
cp .env.example .env
```

Edit `.env` and set `GROQ_API_KEY` and a long random `JWT_SECRET`. Pull the published client and server images:

```bash
docker pull yashdev1/webgenix-server:latest
docker pull yashdev1/webgenix-client:latest
```

Then start the client, server, and MongoDB containers:

```bash
docker compose up -d
```

Open [http://localhost:5173](http://localhost:5173). The client container serves the React build through Nginx and forwards `/api` requests to the server container. MongoDB data is stored in the `mongo_data` Docker volume.

The root `Makefile` provides shortcuts (with `make` installed): `make up`, `make down`, `make build` (pull images), `make rebuild`, `make logs`, `make ps`, and `make restart`. `make clean` removes the containers **and the MongoDB data volume**. The `client/Dockerfile` and `server/Dockerfile` are available for building images locally if needed.

To stop the containers without deleting database data, run:

```bash
docker compose down
```

## 7. Screenshots

<img width="1857" height="907" alt="Screenshot 2026-12-21 170333" src="https://github.com/user-attachments/assets/ccc4f084-e4df-465d-ae46-e4962de64e76" />

<img width="1882" height="895" alt="Screenshot 2026-12-21 170424" src="https://github.com/user-attachments/assets/bed2b479-7c51-486b-b103-7bd89640c959" />
<img width="1893" height="897" alt="Screenshot 2026-12-21 170459" src="https://github.com/user-attachments/assets/47e2f03f-0723-4216-a5e5-fe3b7f3ba823" />

<img width="1792" height="685" alt="image" src="https://github.com/user-attachments/assets/da181ae8-3746-4c76-aaeb-8191a0de6225" />


## 8. AI development experience — Code0

Code0 was used as a development assistant during implementation. It helped draft test cases and investigate an issue around the Groq configuration. That investigation highlighted the need to configure the Groq API key and align the application settings with the provider used by the server.

Examples of development tasks supported with Code0:

1. Drafting test cases for application behavior.
2. Investigating the Groq configuration issue and checking the required API key setup.
3. Reviewing the client-to-server request flow to help trace how prompts reach the generation service and how results return to the builder.

The generated or suggested changes were reviewed against the project code before use.

## License

This project is licensed under the ISC License.
