<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Project extends Model
{
    //
    use HasFactory;

    protected $fillable = [
        'name',
        'description',
        'user_id',
        'client_id',
        'deadline',
        'status'
    ];

    public function client() {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function employees() {
        return $this->belongsToMany(User::class, 'project_user');
    }

    public function tasks() {
        return $this->hasMany(Task::class);
    }
}
