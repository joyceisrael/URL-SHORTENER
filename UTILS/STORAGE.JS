const fs = require('fs').promises;
const path = require('path');

const STORAGE_FILE = path.join(__dirname, 'urls.json');

// Charger les URLs existantes depuis le fichier
async function loadUrls() {
    try {
        const data = await fs.readFile(STORAGE_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        // Si le fichier n'existe pas, retourne un objet vide
        return {};
    }
}

// Sauvegarder les URLs dans le fichier
async function saveUrls(urls) {
    try {
        await fs.writeFile(STORAGE_FILE, JSON.stringify(urls, null, 2));
    } catch (error) {
        console.error('Erreur lors de la sauvegarde des URLs:', error);
        throw error;
    }
}

// Initialiser le module
let urls = {};

async function init() {
    urls = await loadUrls();
}

// Exporter les fonctions
module.exports = {
    async saveUrl(code, url) {
        urls[code] = url;
        await saveUrls(urls);
    },
    getUrl(code) {
        return urls[code];
    },
    init
};
