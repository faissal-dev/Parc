<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Tymon\JWTAuth\Facades\JWTAuth;

class AdminDashboard extends Controller
{
    // Dashboard pour l'admin
    public function dashboard(Request $request)
    {
        try {
            // Récupérer l'utilisateur authentifié
            $user = JWTAuth::parseToken()->authenticate();

            // Vérifier si l'utilisateur a le rôle d'admin (role = 1)
            if ($user->role !== 1) {
                return response()->json(['error' => 'Accès refusé. Admin seulement.'], 403);
            }

            // Retourner les données du tableau de bord de l'admin
            return response()->json([
                'message' => 'Bienvenue sur le tableau de bord admin.',
                'user' => $user
            ], 200);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Token invalide ou expiré'], 401);
        }
    }
}

