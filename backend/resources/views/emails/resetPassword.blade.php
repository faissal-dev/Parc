<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Réinitialisation du mot de passe</title>
</head>
<body>
    <p>Bonjour,</p>
    <p>Vous avez demandé une réinitialisation de votre mot de passe.</p>
    <p>Cliquez sur le bouton ci-dessous pour modifier votre mot de passe:</p>

    <a href="{{ $url}}" style="
        display: inline-block;
        padding: 10px 20px;
        background-color: #007bff;
        color: white;
        text-decoration: none;
        font-weight: bold;
        border-radius: 5px;
    ">
        Réinitialiser mon mot de passe
    </a>

    <p>Si vous n'avez pas fait cette demande, ignorez cet email.</p>
    <p>Merci,</p>
    <p>fayssal</p>
</body>
</html>
