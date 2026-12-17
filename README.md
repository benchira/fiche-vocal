# Fiche Vocale (Vangare)

Voix (français / derja) + photo → fiche produit modifiable → CSV. 100 % côté client, sans build ni dépendance.

## Tout gratuit : choix retenus

- **Transcription et extraction : Gemini** (`gemini-3.8-flash`, repli sur `gemini-3.5-flash-lite`), avec le quota gratuit de chaque utilisateur. `gemini-2.5-flash` a été retiré le 1er décembre 2026.
- **FarukSTT retiré** : aucun fournisseur d'inférence ne le sert, il faudrait louer un serveur.
- **Baarcha / Punica (Fennec) non intégré** : crédit de départ de 1,67 $ valable 30 jours, puis payant ; leur documentation interdit de mettre la clé dans un navigateur ou une application mobile.

## Clé Gemini

1. Ouvrir https://aistudio.google.com/apikey et se connecter avec un compte Google.
2. « Create API key », puis copier la clé.
3. Dans l'app : ⚙️ Paramètres → coller → Sauvegarder → Tester la connexion.

Niveau gratuit : les quotas sont limités (visibles dans AI Studio) et Google peut utiliser vos contenus pour améliorer ses produits. N'enregistrez rien de personnel.

## Hébergement (HTTPS obligatoire)

La caméra et le micro (`getUserMedia`) ne fonctionnent qu'en **HTTPS** ou sur `localhost`. Ouvrir `index.html` comme fichier ne suffit pas.

- **GitHub Pages** : nouveau dépôt → y déposer tous les fichiers → Settings → Pages → « Deploy from a branch », `main`, `/ (root)`.
- **Netlify** : glisser le dossier sur https://app.netlify.com/drop.
- **Vercel** : `vercel` dans le dossier, ou importer le dépôt GitHub.
- **Essai sur PC** : `python -m http.server 8000`, puis http://localhost:8000. L'adresse IP du PC en `http://` ne marchera pas depuis le téléphone.

Ne mettez jamais vos clés dans les fichiers : elles se saisissent dans l'app.

## Installation sur Android

Ouvrir l'adresse HTTPS dans **Chrome** → menu ⋮ → « Ajouter à l'écran d'accueil » (ou « Installer l'application ») → accepter, puis autoriser caméra et micro.

## Diffuser à d'autres utilisateurs (0 €)

1. Héberger sur GitHub Pages (dépôt public) et partager le lien ou un QR code.
2. Chaque utilisateur installe l'application depuis Chrome et saisit **sa propre clé**. Ne partagez jamais la vôtre et ne la mettez pas dans le code.
3. APK à télécharger (facultatif) : https://www.pwabuilder.com génère un paquet Android à partir du lien. Android demandera d'autoriser les sources inconnues. Le Play Store exige un compte développeur payant (frais unique).

**Conditions Google (à respecter)** : pour des utilisateurs dans l'Espace économique européen (dont la France), en Suisse ou au Royaume-Uni, seuls les services **payants** de l'API sont autorisés. L'offre gratuite convient donc à une diffusion en Tunisie, pas à une diffusion en Europe. L'API est prévue pour un usage professionnel et les 18 ans et plus : https://ai.google.dev/gemini-api/terms

## Utilisation

Paramètres → enregistrer → prendre une photo → Transcrire → corriger → Extraire → vérifier → Exporter CSV.

## Limitations connues

- **Clés en clair** dans `localStorage` : usage personnel seulement. Sur GitHub Pages, toutes vos pages `votrenom.github.io` partagent ce stockage.
- **Format audio** : webm/opus converti sur le téléphone en WAV 16 kHz mono ; 3 minutes maximum.
- **Derja** : des erreurs sont probables, surtout dans le bruit. Relisez le texte et le **prix** (« alf » est interprété comme dinar).
- **Catégories** : les 5 du cahier des charges. Vérifiez qu'elles correspondent à celles de votre site (constante `LISTES` dans `app.js`).
- **Photo** : non incluse dans le CSV (colonnes imposées) ; bouton de téléchargement séparé.
- **CSV** : séparateur virgule. Excel en français peut tout mettre dans une colonne : utiliser Données → À partir d'un fichier texte/CSV. Une valeur commençant par `= + - @` reçoit une apostrophe (protection contre les formules).
- **Import sur Vangare.tn** : l'app produit le fichier, elle ne l'envoie pas au site.
- Audio, vidéo et photo restent en mémoire : un rechargement les efface (le texte et la fiche sont conservés).
- Hors ligne, l'interface s'ouvre mais les API ne répondent pas.
- Conçu pour Chrome Android ; les autres navigateurs ne sont pas testés.
