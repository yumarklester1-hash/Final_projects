<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\TaskCategory;

class TaskCategoryController extends Controller
{
    public function index()
    {
        return TaskCategory::orderBy('name')->get();
    }
}
