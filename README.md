# YAB / GIPA — Projet Fullstack

> **Client :** Générale Industrielle des Produits Alimentaires (GIPA) — Filiale Poulina Group Holding
> **Produit :** Site vitrine institutionnel + Backoffice CMS
> **Stack :** FastAPI (Python 3.12) · React 18 + Vite + TypeScript · PostgreSQL · Redis

---

## Structure du Projet

```
p_yab/
├── backend/                  ← API FastAPI (Python)
│   ├── app/
│   │   ├── api/v1/           ← Routes : auth, products, universes, pages, media
│   │   ├── core/             ← Config, sécurité, dépendances, rate limiting
│   │   ├── models/           ← Modèles SQLAlchemy (ORM)
│   │   ├── schemas/          ← Schémas Pydantic (validation)
│   │   ├── services/         ← Logique métier
│   │   ├── db/               ← Session DB + migrations Alembic
│   │   └── main.py           ← Point d'entrée FastAPI
│   ├── requirements.txt      ← Dépendances Python
│   └── .env.example          ← Variables d'environnement
│
├── frontend/                 ← Application React + Vite + TypeScript
│   ├── src/
│   │   ├── pages/            ← Pages publiques et admin
│   │   │   └── HomePage.tsx  ← Page d'accueil (charte yab2.html)
│   │   ├── components/       ← Composants réutilisables
│   │   ├── hooks/            ← Custom hooks React
│   │   ├── store/            ← État global (Zustand)
│   │   ├── services/         ← Appels API (Axios)
│   │   └── router/           ← React Router + guards
│   ├── tailwind.config.js
│   ├── vite.config.ts
│   └── package.json
│
├── venv/                     ← Environnement virtuel Python (local)
├── yab2.html                 ← Charte graphique de référence
├── YAB_GIPA_PROJECT.md       ← Spécification complète du projet
└── README.md                 ← Ce fichier
```

---

## Lancement en Développement

### Prérequis

| Outil | Version minimale | Vérification |
|-------|:----------------:|:------------:|
| Python | 3.12+ | `python --version` |
| Node.js | 18+ | `node --version` |
| npm | 9+ | `npm --version` |
| PostgreSQL | 15+ | `psql --version` |

> **PostgreSQL doit être installé et démarré localement** avant de lancer le backend.

---

### 1. Backend — FastAPI

#### Activer l'environnement virtuel (déjà créé)

```powershell
# Depuis le dossier p_yab/
.\venv\Scripts\Activate.ps1
```

> Si PowerShell refuse l'exécution de scripts, lancez d'abord :
> ```powershell
> Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
> ```

#### (Optionnel) Réinstaller les dépendances

```powershell
.\venv\Scripts\pip install -r backend\requirements.txt
```

#### Configurer les variables d'environnement

```powershell
# Copier le fichier exemple
copy backend\.env.example backend\.env
# Puis éditer backend\.env avec vos paramètres
```

Variables à renseigner dans `backend/.env` :

```env
DATABASE_URL=postgresql://user:password@localhost:5432/yab_gipa
SECRET_KEY=votre_cle_secrete_longue_et_aleatoire
REDIS_URL=redis://localhost:6379
ALLOWED_ORIGINS=http://localhost:5173
ACCESS_TOKEN_EXPIRE_MINUTES=15
REFRESH_TOKEN_EXPIRE_DAYS=7
```

#### Lancer le serveur backend

```powershell
# Depuis p_yab/ avec le venv activé
.\venv\Scripts\uvicorn backend.app.main:app --reload --host 0.0.0.0 --port 8000
```

API disponible sur : **http://localhost:8000**
Documentation Swagger : **http://localhost:8000/docs**
Documentation ReDoc : **http://localhost:8000/redoc**

---

### 2. Frontend — React + Vite

```powershell
# Depuis le dossier p_yab/
cd frontend

# Installer les dépendances (si pas encore fait)
npm install

# Lancer le serveur de développement
npm run dev
```

Application disponible sur : **http://localhost:5173**

---

### 3. Base de Données — PostgreSQL

#### Créer la base de données

```sql
-- Dans psql ou pgAdmin
CREATE DATABASE yab_gipa;
```

#### Initialiser Alembic et lancer les migrations

```powershell
# Depuis p_yab/ avec le venv activé
cd backend
..\venv\Scripts\alembic init db/migrations    # (première fois seulement)
..\venv\Scripts\alembic upgrade head           # Appliquer les migrations
```

---

## Résumé — Lancement Rapide

Ouvrir **3 terminaux** distincts depuis `p_yab/` :

```
Terminal 1 — Backend
─────────────────────────────────────────
> .\venv\Scripts\Activate.ps1
> .\venv\Scripts\uvicorn backend.app.main:app --reload --port 8000

Terminal 2 — Frontend
─────────────────────────────────────────
> cd frontend
> npm run dev

Terminal 3 — (optionnel) Logs / DB
─────────────────────────────────────────
> psql -U postgres -d yab_gipa
```

| Service | URL |
|---------|-----|
| Frontend (React) | http://localhost:5173 |
| API (FastAPI) | http://localhost:8000 |
| Swagger UI | http://localhost:8000/docs |

---

## Architecture Technique

### Backend
- **FastAPI** — Framework API REST haute performance
- **SQLAlchemy + Alembic** — ORM et migrations de base de données
- **PostgreSQL** — Base de données principale
- **Redis** — Cache et rate limiting
- **python-jose** — Authentification JWT (access 15min + refresh 7j)
- **passlib/bcrypt** — Hachage des mots de passe
- **slowapi** — Rate limiting (5 req/min sur `/login`)

### Frontend
- **React 18 + TypeScript** — Interface utilisateur
- **Vite** — Bundler ultra-rapide
- **Tailwind CSS** — Styles utilitaires
- **Framer Motion** — Animations fluides
- **Lucide React** — Icônes modernes
- **Zustand** — Gestion d'état global
- **Axios** — Appels API avec intercepteurs JWT

---

## Sécurité

- Authentification JWT double token avec **rotation automatique** des refresh tokens
- Cookies **httpOnly** (pas de localStorage)
- **RBAC** : 2 rôles → `webmaster` / `superadmin`
- Validation des uploads par **magic bytes** (anti-spoofing)
- **Rate limiting** sur les routes sensibles
- Headers sécurité HTTP (HSTS, CSP, X-Frame-Options…)

---

## Rôles Backoffice

| Action | webmaster | superadmin |
|---|:---:|:---:|
| Créer / modifier un produit | Oui | Oui |
| Supprimer un produit | Non | Oui |
| Upload médias | Oui | Oui |
| Publier une page CMS | Non | Oui |
| Gérer les utilisateurs | Non | Oui |

---

## Univers Produits YAB

| Univers | Marques | Description |
|---------|---------|-------------|
| Produits Frais | YAB | Yaourts brassés, étuvés, aromatisés |
| Desserts Plaisir | YAB | Crèmes desserts, flans, mousses, zgougou |
| Crèmes Glacées | Selja / Olà / Ice Vegas | Leader 60% parts de marché |
| Lait UHT | YAB / Jedida | Stérilisé 140°C / 4 secondes |

---

## Contact GIPA

```
Route de Sousse KM 25, 8085 Seltène, Grombalia — Tunisie
Siège social : Ezahra, Tunisie
Tél : (+216) 71 381 760
Email : info@gipa.com.tn
```

---

*© 2024 GIPA — Filiale de Poulina Group Holding*
