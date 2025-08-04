const { nanoid } = require('nanoid');
const { saveUrl, getUrl, init } = require('../utils/storage');

// Initialiser le stockage
init().catch(console.error);

// Fonction de validation d'URL simple
function isValidUrl(url) {
    try {
        new URL(url);
        return true;
    } catch (e) {
        return false;
    }
}

async function createShortUrl(req, res) {
    try {
        const { url } = req.body;
        
        // Validation de l'URL
        if (!url) {
            return res.status(400).json({ error: 'URL requise' });
        }
        
        if (!isValidUrl(url)) {
            return res.status(400).json({ error: 'Format d\'URL invalide' });
        }
        
        // Génération du code unique
        const code = nanoid(7);
        
        // Sauvegarde de l'URL
        await saveUrl(code, url);
        
        // Construction de l'URL raccourcie
        const shortUrl = `${req.protocol}://${req.get('host')}/${code}`;
        
        // Réponse avec succès
        res.json({ shortUrl });
    } catch (error) {
        console.error('Erreur lors de la création de l\'URL raccourcie:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
}

async function redirectUrl(req, res) {
    try {
        const { code } = req.params;
        if (!code || typeof code !== 'string') {
            return res.status(400).json({ error: 'Code invalide' });
        }
        
        const originalUrl = getUrl(code);
        if (!originalUrl) {
            return res.status(404).json({ error: 'URL non trouvée' });
        }
        
        res.redirect(originalUrl);
    } catch (error) {
        console.error('Erreur lors de la redirection:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
}

module.exports = {
    createShortUrl,
    redirectUrl
};
