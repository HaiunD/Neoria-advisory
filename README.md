# NEORIA Advisory — Site web

Site statique (HTML/CSS/JS vanilla), aucune dépendance, aucun build.

## Structure
- `index.html` — accueil : hero vidéo, compteurs animés, 3 pôles, différence, équipe, bandeau institutions, contact
- `blog.html` — page ressources (référencement naturel)
- `articles/` — 3 articles SEO
- `style.css` — feuille de style unique
- `script.js` — animations (reveal au scroll + compteurs)
- `assets/` — logo.png, logo-white.png (footer), david-portrait.jpg (photo N&B, section Équipe)
  ⚠ Le dossier `assets/` DOIT être envoyé avec le reste : sans lui, aucune image ne s'affiche en ligne.
- `sitemap.xml`, `robots.txt` — SEO technique
- `CNAME` — pour GitHub Pages uniquement (à SUPPRIMER si déploiement Vercel)

## Vidéo de fond du hero
Définie dans `index.html`, balise `<video>` → `<source src="...">`.
L'URL actuelle pointe vers une vidéo libre de droits distante. Pour utiliser
la tienne : place un fichier `assets/hero.mp4` (idéalement < 5 Mo, 1080p, muette)
et remplace l'attribut `src` par `assets/hero.mp4`.
Si aucune vidéo ne charge, le hero reste sur un fond bleu nuit — le site
reste parfaitement lisible.

## Déploiement Vercel (recommandé ici)
1. Supprimer le fichier `CNAME` (spécifique GitHub Pages).
2. Importer le repo dans Vercel → Framework: Other, pas de build.
3. Settings → Domains → ajouter www.neoriadvisory.com + le domaine racine.
4. Chez le registrar (LWS) :
   - A    @    76.76.21.21
   - CNAME www  (valeur exacte fournie par Vercel)
   - Supprimer tout A @ en double (page parking).

## À personnaliser
- Email (adresse 127 bd Malesherbes 75017 Paris et tél. 06 24 54 13 27 renseignés)
- Vérifier l'email `contact@neoriadvisory.com`
