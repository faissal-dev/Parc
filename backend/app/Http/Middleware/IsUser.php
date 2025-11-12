<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class IsUser
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = auth()->user();
    
        if (!$user) {
            return response()->json(['message' => 'Non authentifié'], 401);
    }
    
        // Vérifier que l'utilisateur accède uniquement à SON propre dashboard
        if ($user->role!== 0 || $request->user()->id!== $user->id) {
            return response()->json(['message' => 'Accès interdit'], 403);
    }
    
        return $next($request);
    }
}
