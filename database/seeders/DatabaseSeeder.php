<?php

namespace Database\Seeders;

use App\Models\Student;
use App\Models\Task;
use App\Models\TaskCategory;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        TaskCategory::insert([
            ['name' => 'Homework', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Project', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Exam Preparation', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Lab Work', 'created_at' => now(), 'updated_at' => now()],
        ]);

        $student = Student::create([
            'name' => 'Ariel Santos',
            'email' => 'ariel@example.com',
            'course' => 'Information Systems',
        ]);

        $student2 = Student::create([
            'name' => 'Daniela Cruz',
            'email' => 'daniela@example.com',
            'course' => 'Web Development',
        ]);

        Task::create([
            'student_id' => $student->id,
            'category_id' => TaskCategory::where('name', 'Homework')->value('id'),
            'title' => 'Research MVC architecture',
            'description' => 'Write a short summary about controllers, models, and views.',
            'status' => 'Pending',
            'priority' => 'High',
            'due_date' => now()->addDays(3)->toDateString(),
        ]);

        Task::create([
            'student_id' => $student2->id,
            'category_id' => TaskCategory::where('name', 'Project')->value('id'),
            'title' => 'Build student task tracker UI',
            'description' => 'Implement the dashboard and task form using React.',
            'status' => 'In Progress',
            'priority' => 'Medium',
            'due_date' => now()->addDays(5)->toDateString(),
        ]);

        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);
    }
}
