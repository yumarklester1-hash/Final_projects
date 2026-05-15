# Student Task Tracker Documentation

## Project Overview
Student Task Tracker is a web-based management system for school assignments.
It uses Laravel MVC for backend structure, MySQL for relational storage, and React for dynamic frontend interaction.
Users can add students, create tasks, update assignment status, and delete records through a responsive dashboard.

## System Scope
- Manage students and their registered courses.
- Create, read, update, and delete tasks.
- Assign each task to a student and a category.
- Display live status summaries and task tracking cards.

## Database Design
The system uses three normalized tables:
- `students` — stores student metadata.
- `task_categories` — stores task categories such as Homework and Exam.
- `tasks` — stores assignment details and references students and categories.

### ERD
```mermaid
erDiagram
    STUDENTS {
        int id PK
        string name
        string email
        string course
    }
    TASK_CATEGORIES {
        int id PK
        string name
    }
    TASKS {
        int id PK
        int student_id FK
        int category_id FK
        string title
        text description
        string status
        string priority
        date due_date
    }

    STUDENTS ||--o{ TASKS : has
    TASK_CATEGORIES ||--o{ TASKS : defines
```

## Architecture
The project follows Laravel MVC:
- Models: `Student`, `Task`, `TaskCategory`
- Controllers: `DashboardController`, `Api\StudentController`, `Api\TaskController`, `Api\TaskCategoryController`
- Views: `dashboard.blade.php`
- Frontend: React component tree in `resources/js/components/App.jsx`

### Flow
```mermaid
flowchart TD
    A[Browser] -->|GET /| B[DashboardController]
    B --> C[dashboard.blade.php]
    C --> D[React App]
    D -->|GET /api/students| E[StudentController@index]
    D -->|GET /api/task-categories| F[TaskCategoryController@index]
    D -->|GET /api/tasks| G[TaskController@index]
    D -->|POST /api/tasks| G
    D -->|PUT /api/tasks/:id| G
    D -->|DELETE /api/tasks/:id| G
```

## Technical Notes
- The React frontend uses Axios to call the Laravel API endpoints.
- Server-side validation runs in controllers to protect against invalid requests.
- MySQL is configured in `.env` with `DB_CONNECTION=mysql`.
- The application can run through XAMPP or `php artisan serve` after installing dependencies.

## Running the App
1. Install PHP dependencies: `composer install`
2. Install node packages: `npm install`
3. Prepare the database: create MySQL database `student_task_tracker`
4. Run migrations: `php artisan migrate`
5. Start the Vite server: `npm run dev`
6. Access the app at `http://localhost/student-task-tracker/public`
