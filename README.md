# Club d'Échecs JFN — Site officiel & Tournois

Site vitrine du **Club d'Échecs & Jeux de Société de JFN HighTech University Institute**.
Il permet de présenter le club, afficher le calendrier des activités, rediriger vers WhatsApp et enregistrer les inscriptions aux tournois.

## Fonctionnalités
- **Présentation du club** : esprit de jeu, format suisse, ouverture aux débutants comme aux joueurs classés.
- **Calendrier des activités** : entraînements du mercredi (13h00), Tournoi Rapide (5 rondes, 10+5) et Championnat annuel (Coupe du Président).
- **Inscription aux tournois** : formulaire HTML/JS relié à un Google Sheet via Google Apps Script.
- **Contact direct** : redirection vers WhatsApp pour les demandes d'informations.

## Stack technique
- **Frontend** : HTML5, CSS3 (thème sombre / accents dorés), JavaScript Vanilla.
- **Endpoint d'inscription** : Google Apps Script (`doPost` en `text/plain` pour éviter les blocages CORS) + Google Sheets.
- **Serveur & sécurité (déploiement académique)** : Apache2 sous Linux Mint, HTTPS (certificat auto-signé OpenSSL) et en-tête HSTS (`Strict-Transport-Security`).

## Structure du projet
```text
club-echecs-jfn/
├── assets/
│   └── logo-club.jpeg
├── index.html
├── styles.css
├── app.js
├── .gitignore
└── README.md