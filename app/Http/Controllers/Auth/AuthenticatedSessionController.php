<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Inertia\Response;

class AuthenticatedSessionController extends Controller
{
    /**
     * Display the login view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Login', [
            'canResetPassword' => Route::has('password.request'),
            'status' => session('status'),
        ]);
    }

    /**
     * Handle an incoming authentication request.
     */
    public function store(LoginRequest $request): RedirectResponse
    {
        $request->authenticate();
        $request->session()->regenerate();

        // $userRole = $request->user()->role;

        $userRole = strtolower(trim($request->user()->role));

        if($userRole === 'admin'){
            return redirect('/tasks');
        }

        if($userRole === 'employee') {
            return redirect('/employee/tasks');
        }

        if($userRole === 'client') {
            return redirect('/client/dashboard');
        }

        // dd('The exact role is : ' . $userRole . '"');

        // if($userRole === 'admin') {
        //     // return redirect()->intended('/tasks');
        //     return redirect('/tasks');
        // }elseif ($userRole === 'employee') {
        //     return redirect('/employee/tasks');
        // }elseif ($userRole === 'client') {
        //     return redirect('/client/dashboard');
        // }

        // return redirect()->intended(route('dashboard', absolute: false));
        return redirect(route('dashboard', absolute:false));


        // $request->authenticate();

        // $request->session()->regenerate();

        // $role = $request->user()->role;

        // if ($role === 'admin') {
        //     return redirect()->intended('/admin/projects');
        // } elseif ($role === 'employee') {
        //     return redirect()->intended('/employee/tasks');
        // } elseif ($role === 'client') {
        //     return redirect()->intended('/client/dashboard');
        // }

        // return redirect()->intended('/');
    }

    /**
     * Destroy an authenticated session.
     */
    public function destroy(Request $request): RedirectResponse
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();

        $request->session()->regenerateToken();

        return redirect('/');
    }
}
