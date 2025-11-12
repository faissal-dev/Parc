<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

Route::get('/', function () {
    return view('welcome');
});



use Illuminate\Support\Facades\Mail;

Route::get('/test-mail', function () {
    try {
        Mail::raw('Ceci est un test d\'envoi via Sendinblue.', function ($message) {
            $message->to('faysallamzabi@gmail.com')
                    ->subject('Test Laravel via Sendinblue');
        });
        return 'Email envoyé avec succès ✅';
    } catch (\Exception $e) {
        return 'Erreur : ' . $e->getMessage();
    }
});


