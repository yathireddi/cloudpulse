# 🚀 CloudPulse – API Uptime & Performance Monitoring

**CloudPulse** is a web-based API monitoring application that helps users monitor API availability, track response times, view uptime statistics, and detect service failures. It periodically checks configured API endpoints and displays their health and performance through a dashboard.

<p align="center">
  **Monitor API Health • Track Performance • Detect Incidents**
</p>

<p align="center">
  [Live Demo](https://cloudpulse-3nfw.onrender.com) •
  [Backend Health](https://cloudpulse-backend-wguv.onrender.com/api/health) •
  [GitHub Repository](https://github.com/yathireddi/cloudpulse)
</p>

---

## 1. Project Name and Description

### Project Name
**CloudPulse – API Uptime & Performance Monitoring**

### Description
CloudPulse is designed to monitor the availability and performance of APIs automatically. It sends periodic requests to configured endpoints and records information such as HTTP status codes, response times, and request success or failure.

The application provides a dashboard where users can view endpoint health, uptime percentages, average response times, and detected incidents.

The main goal of this project is to make API monitoring simple and help identify availability and performance problems.

---

## 2. Features and Functionality

- **API Monitoring:** Automatically checks configured API endpoints.
- **Endpoint Management:** Add, view, pause, resume, and delete endpoints.
- **Health Status Tracking:** Displays Healthy, Degraded, and Down statuses.
- **Uptime Monitoring:** Calculates endpoint uptime percentages.
- **Response Time Tracking:** Measures and displays API response times.
- **Incident Detection:** Detects repeated failures and creates incidents.
- **Incident Management:** Tracks open and resolved incidents.
- **Performance Dashboard:** Displays monitoring information using charts and statistics.
- **Automated Scheduling:** Runs endpoint checks periodically.
- **API Testing:** Includes automated backend tests.

---

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| Vite | Frontend development and build tool |
| Node.js | Backend runtime |
| Express.js | Backend API framework |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modeling |
| Recharts | Dashboard charts and visualizations |
| node-cron | Scheduling periodic API checks |
| Jest | Backend testing |
| Supertest | HTTP endpoint testing |
| MongoDB Memory Server | Database testing |
| Git and GitHub | Version control and source code management |
| Render | Application deployment |
| Code0 | AI-assisted development |

---

## 4. Application Architecture

CloudPulse follows a frontend-backend architecture. The frontend communicates with the backend through REST APIs, and the backend stores monitoring information in MongoDB.

### Architecture Diagram

```text
             USER
               |
               v
       REACT FRONTEND
          (Vite)
               |
               | HTTP / REST API
               v
       NODE.JS + EXPRESS
            BACKEND
               |
       +-------+--------+
       |                |
       v                v
  API CHECKER       INCIDENT SERVICE
       |                |
       v                v
  TARGET APIs      STATUS & INCIDENTS
       |
       v
   CHECK RESULTS
       |
       v
   MONGODB ATLAS
       |
       v
   STATS SERVICE
       |
       v
  DASHBOARD CHARTS
```

### Main Components

**1. Frontend**
- Built using React and Vite.
- Displays endpoint information and monitoring statistics.
- Provides forms to manage API endpoints.
- Displays performance charts and incident information.

**2. Backend**
- Built using Node.js and Express.js.
- Provides REST API endpoints.
- Checks the availability of configured APIs.
- Processes monitoring results and detects incidents.

**3. Database**
- Uses MongoDB Atlas to store endpoint information, check logs, and incident records.
- Mongoose is used to interact with MongoDB.

**4. Scheduler**
- Uses node-cron to run monitoring checks automatically.
- Executes checks at configured intervals.

---

## 5. Setup and Installation

### Prerequisites

Install the following before running the project:

- Node.js and npm
- Git
- MongoDB Atlas account or a MongoDB connection string
- Code editor such as Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/yathireddi/cloudpulse.git
cd cloudpulse
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 3: Configure Backend Environment Variables

Create a `.env` file inside the `backend` folder.

Add the following configuration:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

Replace `your_mongodb_connection_string` with your actual MongoDB connection string.

### Step 4: Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### Step 5: Configure Frontend Environment

Create a `.env` file inside the `frontend` folder:

```env
VITE_API_URL=http://localhost:5000
```

---

## 6. Instructions to Run

### Start the Backend

Open a terminal:

```bash
cd backend
npm run dev
```

The backend server should start on:

`http://localhost:5000`

Check backend health:

`http://localhost:5000/api/health`

Expected response:

```json
{
  "status": "ok"
}
```

### Start the Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

Open the frontend URL shown in the terminal. By default, Vite usually uses:

`http://localhost:5173`

### Run Backend Tests

From the backend folder, execute:

```bash
npm test
```

The project includes Jest and Supertest tests for backend functionality.

---

## 7. Screenshots and Demonstration

The following screenshots demonstrate the main features and working interface of CloudPulse.

### 7.1 CloudPulse Dashboard

![CloudPulse Dashboard]<img width="1280" height="570" alt="image" src="https://github.com/user-attachments/assets/aa425e1c-fe3c-40b5-9e2c-cce8656ec813" />

### 7.2 Endpoint Monitoring

![Endpoint Monitoring]<img width="1280" height="449" alt="image" src="https://github.com/user-attachments/assets/9b373627-3ef0-449b-bdd3-e7b426e970e2" />

### 7.3 Performance Analytics

![Performance Analytics]<img width="1280" height="570" alt="image" src="https://github.com/user-attachments/assets/aa425e1c-fe3c-40b5-9e2c-cce8656ec813" />

### 7.4 Incident Management

![Incident Management]<img width="1280" height="430" alt="image" src="https://github.com/user-attachments/assets/54b0527c-46f8-46e5-8fc7-33b0270dbd9a" />

### 7.5 Add Endpoint

![Add Endpoint]<img width="1280" height="450" alt="image" src="https://github.com/user-attachments/assets/dbde6416-ab3d-49c1-ba43-3aa37d5453b2" />


### Live Application

Try the deployed application:

**Frontend:** https://cloudpulse-3nfw.onrender.com

**Backend Health Check:** https://cloudpulse-backend-wguv.onrender.com/api/health

---

## 8. AI Development Experience – Code0

Code0 was used as an AI-assisted development tool during the development of CloudPulse.

It helped with understanding implementation requirements, generating development guidance, debugging errors, and improving different parts of the application.

AI-generated suggestions were reviewed, tested, and integrated into the project as needed.

### How Code0 Helped in Development

- Assisted in understanding backend implementation requirements.
- Helped identify and debug development errors.
- Supported implementation of monitoring and incident-handling logic.
- Helped with frontend and backend integration.
- Assisted with testing and deployment-related troubleshooting.

---

## 9. Specific Development Tasks Performed Using Code0

The following are five major development activities documented as part of the AI-assisted development process.

### Task 1: API Monitoring Implementation

**Objective:** Implement automatic monitoring of configured API endpoints.

**Code0 assistance:**
- Helped with the API checking implementation.
- Assisted with request timeout handling.
- Helped handle HTTP status codes and failed requests.
- Supported measuring API response time.

**Final Outcome:** CloudPulse can send requests to configured endpoints and record their monitoring results.

### Task 2: Incident Detection and Management

**Objective:** Detect API failures and manage incidents.

**Code0 assistance:**
- Helped develop the incident-processing logic.
- Assisted with consecutive failure tracking.
- Helped implement failure-threshold handling.
- Supported incident creation and resolution logic.

**Final Outcome:** The application can identify repeated API failures and track incidents.

### Task 3: Uptime and Performance Statistics

**Objective:** Calculate uptime and average API response time.

**Code0 assistance:**
- Helped with MongoDB aggregation logic.
- Assisted in grouping check logs by endpoint.
- Helped calculate uptime percentages.
- Supported average response-time calculations.

**Final Outcome:** The dashboard displays endpoint uptime, average latency, and total checks.

### Task 4: Frontend and Backend Integration

**Objective:** Connect the React frontend with the Express backend.

**Code0 assistance:**
- Helped identify frontend API configuration requirements.
- Assisted with API base URL configuration.
- Supported environment-variable setup.
- Helped troubleshoot communication between frontend and backend.

**Final Outcome:** The frontend can retrieve monitoring data and communicate with the deployed backend.

### Task 5: Testing, Debugging, and Deployment

**Objective:** Test the application and prepare it for deployment.

**Code0 assistance:**
- Helped investigate dependency and configuration errors.
- Assisted with debugging backend issues.
- Supported testing with Jest and Supertest.
- Helped troubleshoot database and deployment configuration.

**Final Outcome:** Backend tests were executed successfully, and the application was deployed using Render.

---

## 10. Project Structure

```text
cloudpulse/
│
├── backend/
│   ├── src/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── server.js
│   │
│   ├── seed/
│   ├── tests/
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── docs/
│   └── screenshots/
│       ├── dashboard.png
│       ├── endpoints.png
│       ├── performance.png
│       ├── incidents.png
│       └── add-endpoint.png
│
├── CODE0-DEVELOPMENT.md
├── README.md
└── .gitignore
```

## 11. Future Enhancements

- User authentication and account management.
- Email notifications for API failures.
- More detailed performance analytics.
- Custom monitoring intervals.
- Exportable monitoring reports.

---

## 12. Conclusion

CloudPulse demonstrates how API monitoring can be implemented using modern web technologies. It provides automated endpoint checks, health status tracking, uptime calculations, performance monitoring, and incident detection through a simple dashboard.

The project also provided practical experience in full-stack development, REST API integration, database management, automated testing, debugging, AI-assisted development, and application deployment.

---

## 13. Author

**Developed by:** Yathi Reddy

**Project:** CloudPulse – API Uptime & Performance Monitoring

**GitHub:** https://github.com/yathireddi/cloudpulse

**Live Demo:** https://cloudpulse-3nfw.onrender.com

