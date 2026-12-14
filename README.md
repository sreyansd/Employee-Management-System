# Employee Management System

Full-stack CRUD app: **Spring Boot 3 (Java 17) + Spring Data JPA + H2** backend and **React (Vite)** frontend.

## Features
- Create, read, update, delete employees
- Search by name
- Server-side validation (name, valid email, department, positive salary) shown in the form
- Unique email check, global exception handling, CORS configured
- In-memory H2 database (no installation needed) — console at http://localhost:8080/h2-console
  (JDBC URL `jdbc:h2:mem:employeedb`, user `sa`, empty password)

## Run the backend (port 8080)
```bash
cd backend
mvn spring-boot:run
```

## Run the frontend (port 5173)
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173

## REST API
| Method | Endpoint                    | Description              |
|--------|-----------------------------|--------------------------|
| GET    | /api/employees?search=ravi  | List / search employees  |
| GET    | /api/employees/{id}         | Get one employee         |
| POST   | /api/employees              | Create employee          |
| PUT    | /api/employees/{id}         | Update employee          |
| DELETE | /api/employees/{id}         | Delete employee          |

Sample body:
```json
{ "name": "Ravi Kumar", "email": "ravi@example.com", "department": "IT", "salary": 55000 }
```
