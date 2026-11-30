# Portfolio de Jordan Egue

Next.js (App Router) et MDX. Le contenu vit dans `content/`, le code dans `src/`.

Le site existe en français (`/fr`) et en anglais (`/en`). Une visite sur `/` est redirigée vers la langue du navigateur par `src/proxy.ts` (anglais si ni le français ni l'anglais ne sont demandés). Les textes de l'interface sont dans `src/i18n.ts`.

## Lancer

```sh
pnpm install
pnpm dev        # http://localhost:3000
pnpm build && pnpm start
```

## Ajouter un projet

Crée `content/projets/fr/mon-projet.mdx` et sa traduction `content/projets/en/mon-projet.mdx`, avec le même nom de fichier. Le nom devient l'adresse : `/fr/projets/mon-projet` et `/en/projets/mon-projet`.

```mdx
export const meta = {
  title: "Titre complet du projet",
  short: "Nom court",            // affiché dans la liste de l'accueil
  summary: "Une ou deux phrases.",
  year: "2026",
  context: "Epitech, T-XXX-000", // ou "Projet perso"
  stack: ["Outil 1", "Outil 2"],
  image: "/img/mon-image.jpg",   // optionnel, fichier dans public/img
  imageAlt: "Ce que montre l'image",
  repo: "https://github.com/...",// optionnel, seulement si le repo est public
  order: 7,                      // position dans la liste
};

## Le sujet

Le texte en Markdown...
```

Sans image, la vignette reste vide. Pour avoir un schéma dessiné comme les autres, ajoute une fonction dans `src/components/Covers.tsx` et déclare-la dans l'objet `covers` avec le même nom que le fichier.

Les photos passent en noir et blanc automatiquement. Avant d'en ajouter une, retire ses métadonnées : `exiftool -all= photo.jpg`.

## Écrire un article

Crée `content/blog/fr/mon-article.mdx` et `content/blog/en/mon-article.mdx` :

```mdx
export const meta = {
  title: "Titre de l'article",
  summary: "Le résumé affiché dans la liste.",
  date: "2026-12-01",
};

Le texte...
```

Les tableaux, les listes et les blocs de code Markdown fonctionnent.

## Le flag caché

Les indices sont dans la console du navigateur, `public/robots.txt` et `public/coulisses.txt`. Le formulaire compare l'empreinte SHA-256 de ce qu'on tape avec la constante `HASH` de `src/components/FlagForm.tsx`. Pour changer de flag :

```sh
echo -n 'FLAG{nouveau}' | sha256sum                                 # nouvelle valeur de HASH
echo -n 'FLAG{nouveau}' | tr 'A-Za-z' 'N-ZA-Mn-za-m' | base64      # à mettre dans coulisses.txt
```
