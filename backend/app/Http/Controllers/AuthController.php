<?php

namespace App\Http\Controllers;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Hash;
use Tymon\JWTAuth\Facades\JWTAuth;
use Tymon\JWTAuth\Exceptions\JWTException;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Facades\Mail;
use App\Mail\ResetPasswordMail;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        // Validation des données d'inscription
        $validator = Validator::make($request->all(), [
            'first_name' => 'required|string|max:255',
            'last_name'  => 'required|string|max:255',
            'country'    => 'required|string|max:255',
            'phone'      => 'required|string|max:20',
            'email'      => 'required|string|email|max:255|unique:users,email',
            'password'   => 'required|string|min:8|max:12',
            'sex'        => 'required|in:male,female', // 👈 Ajout de la validation du sexe
            'age'        => 'required|integer|min:0|max:120', // 👈 Validation de l'âge
        ]);

        // Si la validation échoue, renvoyer les erreurs
        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        // Création d'un nouvel utilisateur
        $user = User::create([
            'first_name' => $request->first_name,
            'last_name'  => $request->last_name,
            'country'    => $request->country,
            'phone'      => $request->phone,
            'email'      => $request->email,
            'password'   => Hash::make($request->password),
            'sex'        => $request->sex, // 👈 ajout sexe
            'age'        => $request->age, // 👈 ajout âge
            'role'       => $request->role ?? 0,
        ]);

        // Création du token JWT pour l'utilisateur
        $token = JWTAuth::fromUser($user);

        // Retourner la réponse avec les informations de l'utilisateur et le token
        return response()->json([
            'message' => 'User registered successfully',
            'user'    => $user->makeHidden(['password']),
            'role'    => $user->role,  // Ajouter le rôle ici
            'token'   => $token
        ], 201);

    }

    // 
    public function login(Request $request)
    {
        // Validation des informations de connexion
        $credentials = $request->validate([
            'email'    => 'required|string|email|max:255',
            'password' => 'required|string|min:8',
        ]);

        // Trouver l'utilisateur avec l'email fourni
        $user = User::where('email', $credentials['email'])->first();

        // Vérifier si l'utilisateur existe
        if (!$user) {
            return response()->json(['error' => 'Invalid email'], 401);
        }

        // Vérifier si le mot de passe est correct
        if (!Hash::check($credentials['password'], $user->password)) {
            return response()->json(['error' => 'Incorrect password'], 401);
        }

        // Création du token JWT pour l'utilisateur
        $token = JWTAuth::fromUser($user);

        // Retourner la réponse avec les informations de l'utilisateur, le rôle et le token
        return response()->json([
            'message' => 'User logged in successfully',
            'user'    => $user->makeHidden(['password']), // Masquer le mot de passe
            'role'    => $user->role, // Ajouter le rôle ici
            'token'   => $token
        ], 200);
    }


//
    public function logout(Request $request) {
        $token = JWTAuth::getToken();

        if (!$token) {
            return response()->json(['error' => 'Aucun token reçu'], 401);
    }

        return response()->json(['message' => 'Token reçu: '. $token]); // Debugging
    }



    //
    public function forgotPassword(Request $request)
    {
        $request->validate(['email' => 'required|email|exists:users,email']);

        // Générer le token
        $token = Str::random(40);

        // Stocker dans la table password_reset_tokens
        DB::table('password_reset_tokens')->updateOrInsert(
            ['email' => $request->email],
            ['token' => $token, 'created_at' => now()]
    );

        // ✅ Générer l’URL avec le token et l’email
        $resetUrl = "http://localhost:5173/reset-password?token=". urlencode($token). "&email=". urlencode($request->email);

        // ✅ Envoyer l’email avec l’URL complète
        Mail::to($request->email)->send(new ResetPasswordMail($resetUrl));

        return response()->json(['message' => 'Email envoyé avec succès!']);
    }



    //
public function resetPassword(Request $request)
{
    $request->validate([
        'email' => 'required|email|exists:users,email',
        'token' => 'required',
        'password' => 'required|min:8|confirmed',
    ]);

    $reset = DB::table('password_reset_tokens')->where([
        'email' => $request->email,
        'token' => $request->token
    ])->first();

    if (!$reset) {
        return response()->json(['message' => 'Token invalide ou email incorrect.'], 400);
}

    $user = User::where('email', $request->email)->first();
    $user->update(['password' => Hash::make($request->password)]);

    DB::table('password_reset_tokens')->where('email', $request->email)->delete(); // Supprime le token après usage

    return response()->json(['message' => 'Mot de passe mis à jour avec succès!'], 200);
}
}
