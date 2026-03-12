<?php

namespace App\Http\Controllers;

use App\Models\Task;
use App\Models\Project;
use Illuminate\Support\Facades\Auth;
use App\Services\TaskService;
use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Http\Requests\StoreTaskRequest;
use App\Http\Requests\UpdateTaksRequest;

class EmployeeController extends Controller
{
    //

    protected $taskService;

    public function __construct(TaskService $taskService) {
        $this->taskService = $taskService;
    }

    public function index() {
        // $myTasks  = Task::where('assigned_to', Auth::id())->get();
        $myTasks  = Task::with('project')->where('assigned_to', Auth::id())->latest()->get();
        $myProjects = Auth::user()->employeeProjects()->latest()->get();


        // return Inertia::render('EmployeeDashboard', ['tasks' => $myTasks]);
        return Inertia::render('EmployeeDashboard', [
            'tasks' => $myTasks,
            'projects' => $myProjects
        ]);
    }

    public function store(StoreTaskRequest $request) {
        $validated = $request->validated();
        $validated['assigned_to'] = Auth::id();
        $validated['status'] = 'pending';

        $this->taskService->createTask($validated);
        return redirect()->back()->with('success', 'Task created successfully');
    }
    

    public function update(UpdateTaksRequest $request, $id) {
        $task = Task::findOrFail($id);

        if($task->assigned_to != Auth::id()) about(403);

        $validated = $request->validated();

        $this->taskService->updateTask($id, $request->validated());
        return redirect()->back()->with('success', 'Task updated successfully');
    }

    public function destroy($id) {
        $task = Task::findOrFail($id);

        if($task->assigned_to !== Auth::id()) about(403);

        $this->taskService->deleteTask($id);
        return redirect()->back()->with('success', 'Task deleted successfully');
    }

    public function updateStatus(Request $request, $id) {
        $request->validate(['status' => 'required|in:pending,in_progress,completed']);
        $task = Task::findOrFail($id);

        if($task->assigned_to !== Auth::id()) about(403);

        $this->taskService->updateTask($id, ['status' => $request->status]);
        return redirect()->back();
    }
}
