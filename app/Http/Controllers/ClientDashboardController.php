<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\ProjectService;
use App\Services\ClientService;
use Inertia\Inertia;
use App\Models\Project;
use App\Http\Requests\StoreProjectRequest;
use Illuminate\Support\Facades\Auth;
use App\Http\Requests\UpdateProjectRequest;

class ClientDashboardController extends Controller
{
    protected $projectService;

    public function __construct(ProjectService $projectService) {
        $this->projectService = $projectService;
    }

    public function index()
    {
        $projects = Project::where('client_id', Auth::id())
            ->with(['tasks', 'employees'])
            ->latest()
            ->get();

        return Inertia::render('ClientDashboard', [
            'projects' => $projects
        ]);
    }

    public function store(StoreProjectRequest $request) {
        $validated = $request->validated();


        $validated['client_id'] = Auth::id();
        $validated['status'] = 'pending';

        $this->projectService->createProject($validated);
        return redirect()->back()->with('success', 'Project created successfully');
    }

    public function update(UpdateProjectRequest $request, $id) {
        $project = Project::findOrFail($id);
        if($project->client_id != Auth::id()){
            abort(403, 'Unauthorized action.');
        }

        $this->projectService->updateProject($id, $request->validated());
        return redirect()->back()->with('success', 'Project udpated');
    }

    public function destroy($id) {
        $project = Project::findOrFail($id);
        if($project->client_id != Auth::id());

        $this->projectService->deleteProject($id);
        return redirect()->back()->with('success', 'project deleted');
    }
}