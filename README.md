# 🚀 CloudPulse – API Uptime & Performance Monitoring

<p align="center">
  <strong>Monitor API Health • Track Performance • Detect Incidents</strong>
</p>

<p align="center">
  🌐 [Live Demo](https://cloudpulse-3nfw.onrender.com) •
  ⚙️ [Backend Health](https://cloudpulse-backend-wguv.onrender.com/api/health) •
  📂 [GitHub Repository](https://github.com/yathireddi/cloudpulse)
</p>

---

## 📌 About CloudPulse

**CloudPulse** is a full-stack API uptime and performance monitoring application designed to monitor the availability and response times of API endpoints.

It automatically checks registered endpoints, records monitoring results, calculates uptime statistics, and detects service failures.

The application provides a centralized dashboard where users can monitor endpoint health, analyze performance through charts, manage endpoints, and track incidents.

## ✨ Key Features

- **Automatic API Monitoring:** Periodically checks registered API endpoints.
- **Endpoint Management:** Add, update, pause, resume, and delete endpoints.
- **Health Status Monitoring:** Tracks Healthy, Degraded, and Down statuses.
- **Uptime Calculation:** Calculates endpoint availability over the last 24 hours.
- **Latency Tracking:** Measures and displays average API response times.
- **Incident Detection:** Detects repeated failures and creates incidents.
- **Incident Resolution:** Tracks recovery when an endpoint starts responding successfully again.
- **Interactive Dashboard:** Displays monitoring statistics and performance charts.
- **Monitoring Logs:** Stores endpoint check results in MongoDB.

## 🌐 Live Demo

| Service | URL |
|---|---|
| Frontend | [CloudPulse Dashboard](https://cloudpulse-3nfw.onrender.com) |
| Backend | [CloudPulse Backend](https://cloudpulse-backend-wguv.onrender.com) |
| Backend Health | [Health Check](https://cloudpulse-backend-wguv.onrender.com/api/health) |

## 📸 Application Screenshots

### 1. Dashboard Overview

Displays endpoint uptime percentages, average latency, total checks, and performance charts.

![CloudPulse Dashboard](docs/screenshots/dashboard.png)

### 2. Endpoint Monitoring

View registered endpoints, their URLs, monitoring intervals, and current health status. Pause, resume, or delete endpoints.

![Endpoint Monitoring](docs/screenshots/endpoints.png)

### 3. Performance Analytics

Visualize average response times and compare the performance of monitored endpoints.

![Performance Analytics](docs/screenshots/performance.png)

### 4. Incident Management

Track detected API failures, incident status, start time, resolution time, and failure count.

![Incident Management](docs/screenshots/incidents.png)

### 5. Add New Endpoint

Register an API by providing its name, URL, HTTP method, expected status code, timeout, and monitoring interval.

![Add Endpoint](docs/screenshots/add-endpoint.png)

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend build tool |
| Node.js | Backend runtime |
| Express.js | REST API framework |
| MongoDB Atlas | Database |
| Mongoose | Database object modeling |
| Recharts | Data visualization |
| node-cron | Scheduled monitoring |
| Jest | Backend testing |
| Supertest | API testing |
| Render | Cloud deployment |
| Git & GitHub | Version control |

## 🏗️ System Architecture

```text
                 ┌──────────────────────┐
                 │    React Frontend    │
                 │      Dashboard       │
                 └──────────┬───────────┘
                            │
                         REST API
                            │
                 ┌──────────▼───────────┐
                 │    Express Server    │
                 └──────────┬───────────┘
                            │
             ┌──────────────┼──────────────┐
             │              │              │
       ┌─────▼─────┐  ┌─────▼─────┐  ┌─────▼─────┐
       │  Checker  │  │ Incident  │  │ Statistics│
       │  Service  │  │  Service  │  │  Service  │
       └─────┬─────┘  └─────┬─────┘  └─────┬─────┘
             │              │              │
             └──────────────┼──────────────┘
                            │
                 ┌──────────▼───────────┐
                 │       MongoDB        │
                 │                      │
                 │  Endpoints           │
                 │  Check Logs          │
                 │  Incidents           │
                 └──────────────────────┘

                 Background Scheduler
                 periodically checks
                 active endpoints.
```

## 📂 Project Structure

```text
cloudpulse/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── scheduler.js
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── seed/
│   ├── tests/
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   └── package.json
│
├── docs/
│   └── screenshots/
│       ├── dashboard.png
│       ├── endpoints.png
│       ├── incidents.png
│       ├── add-endpoint.png
│       └── performance.png
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account or local MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/yathireddi/cloudpulse.git
cd cloudpulse
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` and configure your MongoDB connection:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local frontend URL displayed by Vite, usually:

`http://localhost:5173`

### 4. Run Backend Tests

From the backend directory:

```bash
npm test
```

## 🔗 API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend health |
| GET | `/api/endpoints` | Retrieve all endpoints |
| POST | `/api/endpoints` | Register a new endpoint |
| GET | `/api/endpoints/:id` | Retrieve endpoint details |
| PUT | `/api/endpoints/:id` | Update an endpoint |
| DELETE | `/api/endpoints/:id` | Delete an endpoint |
| GET | `/api/endpoints/:id/logs` | Retrieve monitoring logs |
| GET | `/api/incidents` | Retrieve incidents |
| GET | `/api/stats` | Retrieve uptime and latency statistics |

## 🔄 How CloudPulse Works

1. Users register API endpoints through the dashboard.
2. The background scheduler periodically checks active endpoints.
3. The checker sends HTTP requests and measures response times.
4. Monitoring results are saved in MongoDB.
5. The incident service tracks consecutive failures and recovery.
6. The statistics service calculates uptime and average latency.
7. The frontend displays monitoring data through dashboard cards and charts.

## 🧪 Testing

The backend includes automated tests using:

- Jest
- Supertest
- MongoDB Memory Server

The test suite covers backend application logic and API endpoints.

## ⚠️ Current Limitations

- No user authentication or role management.
- No email or messaging notifications.
- Dashboard updates through periodic data fetching rather than WebSockets.
- Designed as a student learning and demonstration project.

## 🎓 What I Learned

- Full-stack application development using React and Node.js.
- Building and integrating REST APIs.
- MongoDB database integration with Mongoose.
- Scheduled background task implementation.
- HTTP request handling and timeout management.
- API uptime and latency calculations.
- Failure detection and incident management.
- Backend testing and cloud deployment.

## 👨‍💻 Author

**Yathireddi**

GitHub: [@yathireddi](https://github.com/yathireddi)

---

<p align="center">
  ⭐ If you like this project, consider giving it a star!
</p>
