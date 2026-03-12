<?php

namespace App\Repositories;

use App\Models\User;

class ClientRepository{
    public function getAllClients(): \Illuminate\Contracts\Pagination\LengthAwarePaginator
    {
        return User::where('role', 'client')->latest()->paginate(10);
        // return User::where('role', 'client')->latest()->get();
    }

    public function findById($id) {
        return User::where('role', 'client')->findOrFail($id);
    }

    public function createClient(array $data) {
        $data['role'] = 'client';
        return User::create($data);
    }

    public function updateClient($id, array $data) {
        $client = $this->findById($id);
        $client->update($data);
        return $client;
    }

    public function deleteClient($id) {
        $client = $this->findById($id);
        return $client->delete();
    }
}