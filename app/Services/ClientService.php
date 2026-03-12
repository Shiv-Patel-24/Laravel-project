<?php 

namespace App\Services;

use App\Repositories\ClientRepository;
use Illuminate\Support\Facades\Hash;

class ClientService {
    protected $clientRepository;

    public function __construct(clientRepository $clientRepository) {
        $this->clientRepository = $clientRepository;
    }

    public function getAllClients() {
        return $this->clientRepository->getAllClients();
    }

    public function createClient(array $data) {
        $data['password'] = Hash::make($data['password']);
        return $this->clientRepository->createClient($data);
    }

    public function updateClient($id, array $data) {
        if(isset($data['password']) && !empty($data['password'])) {
            $data['password'] = Hash::make($data['password']);
        }else {
            unset($data['password']);
        }
        return $this->clientRepository->updateClient($id, $data);
    }

    public function deleteClient($id) {
        return $this->clientRepository->deleteClient($id);
    }
}