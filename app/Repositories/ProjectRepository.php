<?php

namespace App\Repositories;

use App\Models\Project;

class ProjectRepository
{
    public function getAllProjects()
    {
        return Project::with(['client', 'employees', 'tasks'])->latest()->paginate(10);
        // return Project::with(['client', 'employees', 'tasks'])->latest()->get();
    }

    public function findById($id)
    {
        return Project::with(['client', 'employees', 'tasks'])->findOrFail($id);
    }

    public function createProject(array $data)
    {
        return Project::create($data);
    }

    public function updateProject($id, array $data)
    {
        $project = $this->findById($id);
        $project->update($data);
        return $project;
    }

    public function deleteProject($id)
    {
        $project = $this->findById($id);
        return $project->delete();
    }

    public function assignEmployees($project, array $employeeIds)
    {
        if (is_numeric($project)) {
            $project = $this->findById($project);
        }
        $project->employees()->sync($employeeIds);
    }
}