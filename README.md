# NEORIA Advisory — Site web

Site statique (HTML/CSS), aucune dépendance, aucun build.

## Structure
- `index.html` — page d'accueil
- `blog.html` — page ressources (référencement naturel)
- `articles/` — 3 articles SEO
- `style.css` — feuille de style unique
- `assets/` — logo (fond transparent) + photo
- `sitemap.xml`, `robots.txt` — SEO technique

## Déploiement GitHub
    git init
    git add .
    git commit -m "NEORIA Advisory website"
    git branch -M main
    git remote add origin <URL_DE_TON_REPO>
    git push -u origin main

## Publication
- **GitHub Pages** : Settings → Pages → Branch `main` / `root`.
- **Vertex / hébergeur** : servir la racine du repo en statique.
- Nom de domaine : pointer `www.neoriadvisory.com` (CNAME) vers l'hébergement.
  Ajouter un fichier `CNAME` contenant `www.neoriadvisory.com` si GitHub Pages.

## À personnaliser
- Téléphone (placeholder `01 01 01 01 01`)
- Email `contact@neoriadvisory.com`
