<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful;
use Illuminate\Support\Facades\Password;


// ✅ Routes publiques (Login & Register)
Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);
Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
Route::post('/reset-password', [AuthController::class, 'resetPassword']);

// ✅ Routes protégées (Authentification requise)
Route::middleware([EnsureFrontendRequestsAreStateful::class, 'auth:api'])->group(function () {

    // ✅ Récupérer l'utilisateur connecté et son rôle
    Route::get('/user', function (Request $request) {
        return response()->json([
            'user' => $request->user(),
            'role' => $request->user()->role,
        ]);
    });

    // ✅ Déconnexion (Logout)
    Route::post('/logout', [AuthController::class, 'logout']);

    // ✅aaaaaaaaaadddddddmiiiiiiin   Routes Admin (Accès uniquement aux admins)
    Route::middleware(['isAdmin'])->group(function () {


        // all users
        Route::get('/admin/users/all', function () {
            $users = User::select('first_name', 'last_name', 'country', 'sex', 'age', 'email')->get();
        
            return response()->json($users);
        });

        // statistique
    Route::get('/admin/users/statistics', function () {
        $total = User::count();
        $hommes = User::where('sex', 'male')->count();
        $femmes = User::where('sex', 'female')->count();
    
        $hommesAge0 = User::where('sex', 'male')
        ->whereBetween('age', [0, 19])
        ->count();

        $hommesAge1 = User::where('sex', 'male')
                        ->whereBetween('age', [20, 40])
                        ->count();
        $hommesAge2 = User::where('sex', 'male')
                        ->whereBetween('age', [41, 60])
                        ->count();
        $hommesAge3 = User::where('sex', 'male')
                        ->whereBetween('age', [61, 80])
                        ->count();
        $hommesAge4 = User::where('sex', 'male')
                        ->whereBetween('age', [80, 150])
                        ->count();

        $femmesAge0 = User::where('sex', 'female')
                        ->whereBetween('age', [0, 19])
                        ->count();
        $femmesAge1 = User::where('sex', 'female')
                        ->whereBetween('age', [20, 40])
                        ->count();
        $femmesAge2 = User::where('sex', 'female')
                        ->whereBetween('age', [41, 60])
                        ->count();
        $femmesAge3 = User::where('sex', 'female')
                        ->whereBetween('age', [61, 80])
                        ->count();
        $femmesAge4 = User::where('sex', 'female')
                        ->whereBetween('age', [80, 150])
                        ->count();
    
        return response()->json([
            'total_utilisateurs' => $total,
            'hommes_total' => $hommes,
            'femmes_total' => $femmes,

            'hommes_0_19' => $hommesAge0,
            'hommes_20_40' => $hommesAge1,
            'hommes_41_60' => $hommesAge2,
            'hommes_61_80' => $hommesAge3,
            'hommes_80_140' => $hommesAge4,

            'femmes_0_19' => $femmesAge0,
            'femmes_20_40' => $femmesAge1,
            'femmes_41_60' => $femmesAge2,
            'femmes_61_80' => $femmesAge3,
            'femmes_80_140' => $femmesAge4


        ]);
    });

        // 📌 Récupérer tous les utilisateurs  , users Crud
        Route::get('/admin/users', function () {
            $users = User::all();
            return $users->isEmpty()
            ? response()->json(["message" => "Aucun utilisateur trouvé"], 404)
            : response()->json($users);
        });

        // count users by country 
        Route::get('/admin/users/CountByCountry', function (Request $request) {
                        
            if (!$request->user()) {
                return response()->json(['message' => 'Utilisateur non trouvé']);
            }
        
            $usersByCountry = User::select('country')
                                  ->selectRaw('COUNT(*) as total')
                                  ->groupBy('country')
                                  ->get();
        
            return $usersByCountry->isEmpty() ? response()->json(['message' => 'Aucun utilisateur trouvé'], 404)
            : response()->json($usersByCountry);
        });

        //  admin profile
        Route::get('/admin/profile', function (Request $request) {
            return response()->json($request->user());
    });
    
        Route::put('/admin/profile/update', function (Request $request) {
            $admin = $request->user();
    
            $validatedData = $request->validate([
                'first_name' => 'nullable|string|max:255',
                'last_name' => 'nullable|string|max:255',
                'email' => 'nullable|email|max:255|unique:users,email,'. $admin->id,
                'phone' => 'nullable|string|max:20',
                'country' => 'nullable|string|max:255',
                'sex'        => 'nullable|string|in:male,female',
                'age'        => 'nullable|integer|min:0|max:120'
            ]);
    
            $admin->update($validatedData);
            return response()->json(['message' => 'Profil mis à jour avec succès', 'admin' => $admin]);
    });


         // 📌 Mettre à jour un utilisateur , get it , after , update   
            Route::get('/admin/users/{id}', function ($id) {
            $user = User::find($id);
            return $user
            ? response()->json($user)
            : response()->json(['message' => 'Utilisateur non trouvé'], 404);
            });

        Route::put('/admin/users/{id}', function (Request $request, $id) {
            $user = User::find($id);
            if (!$user) {
                return response()->json(['message' => 'Utilisateur non trouvé'], 404);
            }

            $validatedData = $request->validate([
                'first_name' => 'nullable|string|max:255',
                'last_name' => 'nullable|string|max:255',
                'email' => 'nullable|email|max:255|unique:users,email,'. $id,
                'country' => 'nullable|string|max:255',
                'phone' => 'nullable|string|max:20',
                'sex'=> 'nullable|string|in:male,female',
                'age' => 'nullable|integer|min:0|max:120'
            ]);

            $user->update($validatedData);
            return response()->json(['message' => 'Utilisateur mis à jour avec succès', 'user' => $user]);
        });

        // 📌 Supprimer un utilisateur
        Route::delete('/admin/users/{id}', function ($id) {
            $user = User::find($id);
            if (!$user) {
                return response()->json(['message' => 'Utilisateur non trouvé'], 404);
            }
            $user->delete();
            return response()->json(['message' => 'Utilisateur supprimé avec succès']);
        });        
});


    // ✅ Routes User (Accès aux données personnelles)
    Route::middleware(['auth:api'])->group(function () {
        Route::get('/user/profile', function (Request $request) {
            return response()->json($request->user());
    });
    
        Route::put('/user/profile/update', function (Request $request) {
            $user = $request->user();
    
            $validatedData = $request->validate([
                'first_name' => 'nullable|string|max:255',
                'last_name' => 'nullable|string|max:255',
                'email' => 'nullable|email|max:255|unique:users,email,'. $user->id,
                'phone' => 'nullable|string|max:20',
                'country' => 'nullable|string|max:255',
                'sex'=> 'nullable|string|in:male,female',
                'age' => 'nullable|integer|min:0|max:120'
            ]);
    
            $user->update($validatedData);
            return response()->json(['message' => 'Profil mis à jour avec succès', 'user' => $user]);
    });

    
    });
});




