const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware pour vérifier les heures ouvrables
function checkWorkingHours(req, res, next) {
    const now = new Date();
    const day = now.getDay(); // 0 = dimanche, 6 = samedi
    const hour = now.getHours();

    const isWeekday = day >= 1 && day <= 5;
    const isWorkingHours = hour >= 9 && hour < 17;

    if (isWeekday && isWorkingHours) {
        next(); // continuer vers la page
    } else {
        res.send(`
            <h1 style="text-align:center; color:red;">🚫 Site fermé</h1>
            <p style="text-align:center;">Accessible uniquement du lundi au vendredi, de 9h à 17h.</p>
        `);
    }
}

// Middleware statique pour les fichiers CSS
app.use(express.static(path.join(__dirname, 'public')));

// Utiliser le middleware sur toutes les routes
app.use(checkWorkingHours);

// Routes principales
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/services', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'services.html'));
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});

// Lancer le serveur
app.listen(PORT, () => {
    console.log(`🚀 Serveur en cours sur http://localhost:${PORT}`);
});
