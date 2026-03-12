<?php

namespace App\Repositories;
use App\Models\Task;

class TaskRepository{

    public function getAllTasks() {
        return Task::with(['project', 'assignedEmployee'])->latest()->paginate(10);
        // return Task::latest()->get();
    }

    public function createTask($data) {
        return Task::create($data);
    }
    
    public function findById($id) {
        return Task::findOrFail($id);
    }

    public function updateTask($id, array $data) {
        $task = $this->findById($id);
        $task->update($data);
        return $task; 
    }

    public function deleteTask($id) {
        $task = $this->findById($id);
        return $task->delete();
    }
}