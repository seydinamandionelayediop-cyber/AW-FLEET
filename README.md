# AW FLEET & Services — Landing Page

Landing page premium (HTML5 / CSS3 / JavaScript vanilla, sans framework) pour AW FLEET & Services : location de véhicules, gestion de flotte et transport professionnel.

## Structure

```
AW-FLEET-LANDING/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── logo-aw-fleet.png       (logo détouré, fond transparent)
    ├── logo-aw-fleet-original.png
    ├── favicon-16.png / favicon-32.png / favicon-256.png
    └── images/                 (dossier libre pour vos futures images)
```

## Déploiement

### GitHub Pages
1. Créez un dépôt GitHub et poussez le contenu de ce dossier à la racine.
2. Dans les paramètres du dépôt → **Pages**, sélectionnez la branche `main` et le dossier `/root`.
3. Le site sera disponible sur `https://<votre-utilisateur>.github.io/<nom-du-repo>/`.

### Vercel
1. Importez le dossier comme nouveau projet sur [vercel.com](https://vercel.com).
2. Aucune configuration de build n'est nécessaire (site statique).
3. Déployez : Vercel sert directement `index.html`.

### Hébergement classique (FTP / cPanel...)
Uploadez simplement tout le contenu du dossier `AW-FLEET-LANDING/` à la racine de votre hébergement (souvent `public_html/`).

## Personnalisation rapide

- **Numéro WhatsApp** : modifiez la constante `WHATSAPP_NUMBER` en haut de `script.js`.
- **Message WhatsApp par défaut** : modifiez `DEFAULT_MESSAGE` dans `script.js`.
- **Couleurs** : toutes les couleurs sont centralisées dans les variables CSS `:root` en haut de `style.css`.
- **Images de flotte** : ajoutez vos photos de véhicules dans `assets/images/` puis référencez-les dans `index.html`.

## Notes techniques

- Design responsive mobile-first, testé de 360px à grand écran.
- Animations légères au scroll (`IntersectionObserver`), désactivées automatiquement si l'utilisateur préfère les animations réduites (`prefers-reduced-motion`).
- Formulaire de contact : prépare automatiquement un message WhatsApp pré-rempli avec les informations saisies.
- Balises SEO (title, description, keywords, Open Graph) et favicon inclus.
