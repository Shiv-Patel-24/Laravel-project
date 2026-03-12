<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreClientRequest;
use App\Http\Requests\UpdateClientRequest;

use Illuminate\Http\Request;
use App\Services\ClientService;
use Inertia\Inertia;
use App\Models\Project;

class ClientController extends Controller
{
    //
    protected $clientService;

    public function __construct(ClientService $clientService) {
        $this->clientService = $clientService;

    
    }
    
    public function index() {
        $clients = $this->clientService->getAllClients();

        return Inertia::render('Admin/Clients',['clients' =>$clients]);
        
    }

    public function store(StoreClientRequest $request) {
        $this->clientService->createClient($request->validated());

        return redirect()->back();
    }

    public function update(UpdateClientRequest $request, $id) {
        $this->clientService->updateClient($id, $request->validated());
        
        return redirect()->back()->with('success', 'Client updated successfully');
    }

    public function destroy($id) {
        $this->clientService->deleteClient($id);
        return redirect()->back()->with('success', 'Client deleted successfully');
    }
}
