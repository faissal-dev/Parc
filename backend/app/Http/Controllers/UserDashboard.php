<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Tymon\JWTAuth\Facades\JWTAuth;

class UserDashboard extends Controller
{
    // Dashboard pour l'utilisateur
    public function dashboard(Request $request)
    {
        try {
            // Récupérer l'utilisateur authentifié
            $user = JWTAuth::parseToken()->authenticate();

            // Vérifier si l'utilisateur a le rôle d'utilisateur (role = 0)
            if ($user->role !== 0 ) {
                return response()->json(['error' => 'Accès refusé. Utilisateur seulement.'], 403);
            }

            // Retourner les données du tableau de bord de l'utilisateur
            return response()->json([
                'message' => 'Bienvenue sur le tableau de bord utilisateur.',
                'user' => $user
            ], 200);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Token invalide ou expiré'], 401);
        }
    }
} 
