<?php

namespace App\Services;

use App\Repositories\TaskRepository;
use Illuminate\Support\Facades\Auth;

class TaskService {
    protected $taskRepository;

   public function __construct(TaskRepository $taskRepository) {
    $this->taskRepository = $taskRepository;
   }

   public function getAllTasks() {
     return $this->taskRepository->getAllTasks();
   }

   public function createTask(array $data) {
     $data['user_id'] = Auth::id();
     return $this->taskRepository->createTask($data);
   }

   public function updateTask($id, array $data) {
    return $this->taskRepository->updateTask($id, $data);
   }

   public function deleteTask($id) {
     return $this->taskRepository->deleteTask($id);
   }
}