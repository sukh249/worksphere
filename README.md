# WorkSphere
Enterprise Project & Task Management System

**Live demo:** https://worksphere-topaz.vercel.app
**API:** https://worksphere-i997.onrender.com/api/tasks
*(Free server: the first load can take a minute.)*

## Problem
Teams using WhatsApp or Excel lose track of tasks. WorkSphere keeps tasks and roles in one place.

## Features
- Separate Admin, Manager and Employee dashboards
- Kanban board: To Do, In Progress, Done
- Block a task with a reason
- Team workload view
- Tasks saved in a cloud database

## Tech Stack
React, Vite, Java 21, Spring Boot, Spring Data JPA, PostgreSQL (Supabase), Vercel, Render

## API
| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/tasks | List tasks |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/{id} | Update status or blocked reason |

## Screenshots
![Manager](docs/manager.png)
![Admin](docs/admin.png)
![Employee](docs/employee.png)

## Documents
[Project planning](docs/planning.pdf)

## User Authentication
Email and password login uses Supabase Auth. Users choose their own role at sign-up, the API is not yet protected, and the Admin user list is demo data.

## Architecture
![How WorkSphere works](docs/architecture.png)

## API Testing (Postman)
![GET tasks](docs/postman-get.png)
![POST task](docs/postman-post.png)
