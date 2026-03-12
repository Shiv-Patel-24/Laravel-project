<?php

namespace App\Services;

use App\Repositories\ProjectRepository;
use Illuminate\Support\Facades\Auth;

class ProjectService {
    protected $projectRepository;

    public function __construct(ProjectRepository $projectRepository) {
        $this->projectRepository = $projectRepository;
    }

    public function getAllProjects() {
        return $this->projectRepository->getAllProjects();
    }

    public function createProject(array $data) {
        $project = $this->projectRepository->createProject([
            'name' => $data['name'],
            'description' => $data['description'] ?? null,
            'client_id' => $data['client_id'],
            'deadline' => $data['deadline'] ?? null,
            'status' => $data['status'] ?? 'pending',
            'user_id' => Auth::id(),
        ]);

        if (isset($data['employee_ids'])){
            $this->projectRepository->assignEmployees($project->id, $data['employee_ids']);
        }

        return $project;
    }

    public function updateProject($id, array $data) {
       $project = $this->projectRepository->updateProject($id, $data);

       if(isset($data['employee_ids'])){
        $this->projectRepository->assignEmployees($project, $data['employee_ids']);
       }

       return $project;
    }

    public function deleteProject($id) {
        return $this->projectRepository->deleteProject($id);
    }
}