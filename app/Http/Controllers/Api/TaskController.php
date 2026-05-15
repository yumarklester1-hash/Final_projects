<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Task;
use Illuminate\Http\Request;

class TaskController extends Controller
{
    public function index()
    {
        return Task::with(['student', 'category'])->orderBy('due_date')->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'student_id' => ['required', 'exists:students,id'],
            'category_id' => ['required', 'exists:task_categories,id'],
            'title' => ['required', 'string', 'max:180'],
            'description' => ['nullable', 'string', 'max:600'],
            'status' => ['required', 'in:Pending,In Progress,Completed'],
            'priority' => ['required', 'in:Low,Medium,High'],
            'due_date' => ['required', 'date', 'after_or_equal:today'],
        ]);

        return Task::create($validated)->load(['student', 'category']);
    }

    public function update(Request $request, Task $task)
    {
        $validated = $request->validate([
            'student_id' => ['required', 'exists:students,id'],
            'category_id' => ['required', 'exists:task_categories,id'],
            'title' => ['required', 'string', 'max:180'],
            'description' => ['nullable', 'string', 'max:600'],
            'status' => ['required', 'in:Pending,In Progress,Completed'],
            'priority' => ['required', 'in:Low,Medium,High'],
            'due_date' => ['required', 'date', 'after_or_equal:today'],
        ]);

        $task->update($validated);

        return $task->refresh()->load(['student', 'category']);
    }

    public function destroy(Task $task)
    {
        $task->delete();

        return response()->noContent();
    }
}
