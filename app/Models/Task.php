<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Task extends Model
{
    //
    use HasFactory;

     protected $fillable = [
        'project_id',
        'title',
        'description',
        'Responsible',
        'tool',
        'skill',
        'assigned_to',
        'status',
        'deadline',
        'user_id'
    ];

    public function project() {
        return $this->belongsTo(Project::class);
    }

    public function creator() {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function assignedEmployee() {
        return $this->belongsTo(User::class, 'assigned_to');
    }
}
