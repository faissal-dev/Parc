<?php
namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class ResetPasswordMail extends Mailable
{
    use Queueable, SerializesModels;

    public $url;

    public function __construct($url)
    {
        $this->url = $url;
}

    public function build()
    {
        return $this->subject('Réinitialisation du mot de passe')
                    ->view('emails.resetPassword') // ✅ Charge la vue Blade complète
                    ->with(['url' => $this->url]); // ✅ Passe l’URL à la vue
}
}