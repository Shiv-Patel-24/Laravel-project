<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RoleMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next, $role): Response
    {   
        if(! $request->user()){
            return redirect('/login');
        }

        $userRole = strtolower(trim($request->user()->role));
        $requiredRole = strtolower(trim($role));

        if($userRole !== $requiredRole) {
            abort(403, "Access denied. Your role is [{$userRole}], but required role is [{$requiredRole}]");
        };

        return $next($request);
    }
}
