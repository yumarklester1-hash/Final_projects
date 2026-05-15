<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Student;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class StudentController extends Controller
{
    public function index()
    {
        return Student::withCount('tasks')->orderBy('name')->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:180'],
            'course' => ['required', 'string', 'max:120'],
        ]);

        return Student::create($validated);
    }

    public function destroy(Student $student)
    {
        $student->tasks()->delete();
        $student->delete();

        return response()->noContent();
    }
}
