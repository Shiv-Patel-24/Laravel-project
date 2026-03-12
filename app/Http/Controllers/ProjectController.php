<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\ProjectService;
use App\Models\User;
use Inertia\Inertia;

class ProjectController extends Controller
{
    protected $projectService;

    public function __construct(ProjectService $projectService) {
        $this->projectService = $projectService;
    }

    public function index() {
        $projects = $this->projectService->getAllProjects();
        $clients = User::where('role', 'client')->get();
        $employees = User::where('role', 'employee')->get();

        return Inertia::render('Admin/Projects', ['projects' => $projects, 'clients' => $clients, 'employees' => $employees]);
    }

    public function store(Request $request) {
        $request->validate([
            'name' => 'required|string|max:255',
            'client_id'=> 'required|exists:users,id',
            'employee_id' => 'nullable|array',
            'deadline' => 'nullable|date',
        ]);

        $this->projectService->createProject($request->all());

        return redirect()->back();
    }

    public function update(Request $request, $id) {
        $request->validate([
            'name' => 'required|string|max:255',
            'client_id' => 'required|exists:users, id',
            'employee_id' => 'nullable|array',
            'status' => 'required|in:pending, in_progress, completed',
        ]);

        $this->projectService->updateProject($id, $request->all());

        return redirect()->back();
    }

    public function destroy($id) {
        $this->projectService->deleteProject($id);

        return redirect()->back()->with('success', 'Project deleted successfully');
    }
}
