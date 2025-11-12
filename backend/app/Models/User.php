<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Tymon\JWTAuth\Contracts\JWTSubject;  // Importer l'interface JWTSubject

class User extends Authenticatable implements JWTSubject  // Implémenter l'interface JWTSubject
{
    use HasApiTokens, HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'first_name',
        'last_name',
        'country',
        'phone',
        'sex',       // 👈 ajouté
        'age',       // 👈 ajouté
        'role',
        'email',
        'password',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
    ];

    /**
     * Implémentation de la méthode getJWTIdentifier
     * Cette méthode retourne l'identifiant de l'utilisateur (généralement l'ID)
     *
     * @return mixed
     */
    public function getJWTIdentifier()
    {
        return $this->getKey();  // Retourner l'ID de l'utilisateur
    }

    /**
     * Implémentation de la méthode getJWTCustomClaims
     * Cette méthode permet d'ajouter des informations supplémentaires dans le token JWT
     *
     * @return array
     */
    public function getJWTCustomClaims()
    {
        return [];  // Tu peux ajouter des réclamations personnalisées ici si nécessaire
    }
}
