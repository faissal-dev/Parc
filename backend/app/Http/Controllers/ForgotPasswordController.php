<?php


namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Password;

class ForgotPasswordController extends Controller
{
    /**
     * Envoyer le lien de réinitialisation du mot de passe.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function sendResetLinkEmail(Request $request)
    {
        // Validation de l'email (assurez-vous que l'email existe dans la base de données)
        $request->validate([
            'email' => 'required|email|users,email',
        ]);

        // Envoi du lien de réinitialisation
        $status = Password::sendResetLink($request->only('email'));

        // Vérifier si le lien a été envoyé avec succès
        if ($status === Password::RESET_LINK_SENT) {
            return response()->json(['message' => 'Lien de réinitialisation envoyé!']);
        }

        // En cas d'erreur
        return response()->json(['message' => 'Impossible d\'envoyer le lien. Vérifiez votre email.'], 400);
    }
}
