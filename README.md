# Student Task Tracker

A fullstack student task tracking application built with Laravel, MySQL, React, Tailwind CSS, and Axios.

## Features
- Add and manage students
- Create, edit, and delete tasks
- Tasks are assigned to students and categories
- Live dashboard summary cards and task table
- Server-side validation and Laravel MVC architecture

## Project Structure
- `app/Models` - Student, Task, TaskCategory models
- `app/Http/Controllers` - controllers for dashboard and API endpoints
- `resources/views/dashboard.blade.php` - main Laravel view
- `resources/js/components/App.jsx` - React application logic
- `database/migrations` - MySQL table definitions
- `documentation.md` - ERD, architecture, and run instructions

## Setup
1. Install PHP dependencies:
   ```bash
   composer install
   ```
2. Install Node dependencies:
   ```bash
   npm install
   ```
3. Create the MySQL database:
   - Database name: `student_task_tracker`
   - Username: `root`
   - Password: (empty)
4. Run migrations and seed sample data:
   ```bash
   php artisan migrate --seed
   ```
5. Start the frontend build server:
   ```bash
   npm run dev
   ```
6. Open the app in your browser:
   `http://localhost/student-task-tracker/public`

## Notes
- The `.env` file is configured for MySQL with `DB_DATABASE=student_task_tracker`.
- If you prefer to use `php artisan serve`, set `APP_URL=http://127.0.0.1:8000` in `.env`.
