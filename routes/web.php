<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\TaskController;
use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\ClientController;
use App\Http\Controllers\ClientDashboardController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' =>  Route::has('login'),
        'canRegister'=> Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion'=> PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    $role = auth()->user()->role;

    if($role === 'admin') {
        return redirect()->route('admin.dashboard');
    }elseif($role === 'employee'){
        return redirect()->route('employee.tasks');
    }elseif($role === 'client'){
        return redirect()->route('client.dashboard');
    }

    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name ('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy') ;
});


Route::middleware('role:admin')->group(function () {
    Route::get('/tasks', [TaskController::class, 'index'])->name('tasks.index');
    Route::post('/tasks', [TaskController::class, 'store' ])->name('tasks.store');
    Route::patch('/tasks/{id}', [TaskController::class, 'update'])->name('tasks.update');
    Route::delete('/tasks/{id}', [TaskController::class, 'destroy'])->name('tasks.destroy');

    Route::get('/admin/dashboard', function(){
        return Inertia::render('Admin/Dashboard');
    })->name('admin.dashboard');
    
    Route::get('/admin/projects', [ProjectController::class, 'index'])->name('admin.projects');
    Route::post('/admin/projects', [ProjectController::class , 'store']);
    Route::patch('/admin/projects/{id}', [ProjectController::class, 'update']);
    Route::delete('/admin/projects/{id}', [ProjectController::class, 'destroy'])->name('admin.projects.destroy');

    Route::get('/admin/clients', [ClientController::class, 'index'])->name('admin.clients');
    Route::post('/admin/clients', [ClientController::class, 'store']);
    Route::patch('/admin/clients/{id}', [ClientController::class, 'update'])->name('admin.clients.update');
    Route::delete('/admin/clients/{id}', [ClientController::class, 'destroy'])->name('admin.clients.destroy');
});

Route::middleware('role:employee')->group(function () {
    Route::get('/employee/tasks', [EmployeeController::class, 'index'])->name('employee.tasks');
    Route::post('/employee/tasks', [EmployeeController::class, 'store']);
    Route::patch("/employee/tasks/{id}", [EmployeeController::class, 'update']);
    Route::delete("/employee/tasks/{id}", [EmployeeController::class, 'destroy']);
    Route::patch('/employee/tasks/{id}/status', [EmployeeController::class, 'updateStatus'])->name('employee.tasks.updateStatus');
});

Route::middleware('role:client')->group(function () {
    Route::get('/client/dashboard', [ClientDashboardController::class, 'index'])->name('client.dashboard');
    Route::post('/client/projects/{id}', [ClientDashboardController::class, 'store']);
    Route::patch("/client/projects/{id}", [ClientDashboardController::class, 'update']);
    Route::delete('/client/projects/{id}', [ClientDashboardController::class, 'destroy']);
});

require __DIR__.'/auth.php';