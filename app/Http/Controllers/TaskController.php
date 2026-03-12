<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Task;
use App\Models\Project; 
use App\Models\User;
use App\Services\TaskService; 
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class TaskController extends Controller
{
    protected $taskService; 

    public function __construct(TaskService $taskService) {
        $this->taskService = $taskService;
    }

    public function index()
    {
        $tasks = $this->taskService->getAllTasks();
        $projects = Project::latest()->get();
        $employees = User::where('role', 'employee')->get();

        return Inertia::render('Admin/Tasks', [
            'tasks' => $tasks,
            'projects' => $projects, 
            'employees' => $employees
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'project_id' => 'required|exists:projects,id', 
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'assigned_to' => 'required|exists:users,id',
            'deadline' => 'nullable|date',
            'status' => 'required|string',
            'skill' => 'required|string|max:255',
            'tool' => 'required|string|max:255',
            'Responsible' => 'required|string|max:255',
        ]);

        $this->taskService->createTask($request->all());

        return redirect()->back()->with('success', 'Task created successfully');
    }

    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'status' => 'required|string|in:pending,in_progress,completed',
        ]);

        $this->taskService->updateTask($id, $validated);
        return redirect()->back()->with('success', 'Task updated successfully');
    }

    public function destroy($id)
    {
        $this->taskService->deleteTask($id);
        return redirect()->back()->with('success', 'Task deleted successfully');
    }
}