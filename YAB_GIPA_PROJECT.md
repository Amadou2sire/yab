# 🥛 YAB / GIPA — Spécification Projet Fullstack
> **Client :** Générale Industrielle des Produits Alimentaires (GIPA) — Filiale Poulina Group Holding  
> **Produit :** Site vitrine institutionnel + Backoffice CMS  
> **Stack :** FastAPI (Python 3.12) · React 18 + Vite · PostgreSQL · Redis · MinIO  
> **Langue :** Français uniquement  
> **Mode :** Vitrine pure — pas d'e-commerce  

---

## 🏗️ Architecture Générale

```
yab-gipa/
├── backend/
│   ├── app/
│   │   ├── api/v1/
│   │   │   ├── auth.py
│   │   │   ├── products.py
│   │   │   ├── universes.py       ← Les 4 univers YAB (Frais, Desserts, Glaces, UHT)
│   │   │   ├── pages.py           ← Pages de contenu CMS (À propos, certifications...)
│   │   │   ├── media.py
│   │   │   └── users.py
│   │   ├── core/
│   │   │   ├── config.py
│   │   │   ├── security.py
│   │   │   ├── dependencies.py
│   │   │   └── rate_limiter.py
│   │   ├── models/
│   │   │   ├── user.py
│   │   │   ├── product.py
│   │   │   ├── universe.py
│   │   │   ├── page.py
│   │   │   └── media.py
│   │   ├── schemas/
│   │   │   ├── auth.py
│   │   │   ├── product.py
│   │   │   ├── universe.py
│   │   │   ├── page.py
│   │   │   └── media.py
│   │   ├── services/
│   │   │   ├── auth_service.py
│   │   │   ├── product_service.py
│   │   │   ├── page_service.py
│   │   │   ├── media_service.py
│   │   │   └── storage_service.py
│   │   ├── db/
│   │   │   ├── session.py
│   │   │   └── migrations/        ← Alembic
│   │   └── main.py
│   ├── tests/
│   ├── Dockerfile
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.jsx
│   │   │   │   ├── Footer.jsx
│   │   │   │   └── MobileMenu.jsx
│   │   │   ├── home/
│   │   │   │   ├── HeroSection.jsx
│   │   │   │   ├── UniversesSection.jsx   ← 4 univers produits
│   │   │   │   ├── HighlightsSection.jsx  ← Chiffres clés GIPA
│   │   │   │   ├── QualityBanner.jsx      ← ISO 22000 + Agrément sanitaire
│   │   │   │   └── AwardsBanner.jsx       ← Saveurs de l'Année 2018
│   │   │   ├── products/
│   │   │   │   ├── ProductCard.jsx
│   │   │   │   ├── ProductGrid.jsx
│   │   │   │   ├── ProductFilter.jsx
│   │   │   │   ├── Product3DViewer.jsx    ← @react-three/fiber pour GLB
│   │   │   │   └── ProductGallery.jsx
│   │   │   ├── ui/
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Badge.jsx
│   │   │   │   ├── Modal.jsx
│   │   │   │   ├── Spinner.jsx
│   │   │   │   └── Toast.jsx
│   │   │   └── backoffice/
│   │   │       ├── Sidebar.jsx
│   │   │       ├── TopBar.jsx
│   │   │       ├── DataTable.jsx
│   │   │       ├── ProductForm.jsx
│   │   │       ├── PageEditor.jsx         ← Éditeur de contenu (TipTap)
│   │   │       ├── MediaUploader.jsx
│   │   │       └── GLBUploader.jsx
│   │   ├── pages/
│   │   │   ├── public/
│   │   │   │   ├── HomePage.jsx
│   │   │   │   ├── UniversePage.jsx       ← /univers/:slug (Frais, Desserts...)
│   │   │   │   ├── ProductDetailPage.jsx  ← /produits/:slug
│   │   │   │   ├── AboutPage.jsx          ← GIPA + PGH + historique
│   │   │   │   ├── QualityPage.jsx        ← Certifications + labo
│   │   │   │   ├── InnovationPage.jsx     ← Prix + exclusivités
│   │   │   │   ├── ContactPage.jsx
│   │   │   │   └── NotFoundPage.jsx
│   │   │   └── admin/
│   │   │       ├── LoginPage.jsx
│   │   │       ├── DashboardPage.jsx
│   │   │       ├── ProductsPage.jsx
│   │   │       ├── UniversesPage.jsx
│   │   │       ├── PagesPage.jsx          ← CMS contenu
│   │   │       ├── MediaPage.jsx
│   │   │       └── UsersPage.jsx          ← superadmin only
│   │   ├── hooks/
│   │   │   ├── useAuth.js
│   │   │   ├── useProducts.js
│   │   │   ├── usePages.js
│   │   │   └── useMedia.js
│   │   ├── store/
│   │   │   ├── authStore.js               ← Zustand
│   │   │   └── uiStore.js
│   │   ├── services/
│   │   │   ├── api.js                     ← Axios + interceptors token
│   │   │   ├── authService.js
│   │   │   ├── productService.js
│   │   │   └── pageService.js
│   │   ├── router/
│   │   │   ├── index.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── RoleGuard.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── Dockerfile
│   ├── vite.config.js
│   └── package.json
│
├── docker-compose.yml
├── docker-compose.prod.yml
├── nginx/
│   └── nginx.conf
└── README.md
```

---

## 🗄️ Schéma Base de Données (PostgreSQL)

```sql
-- ══════════════════════════════════════════
-- UTILISATEURS BACKOFFICE
-- ══════════════════════════════════════════
CREATE TYPE user_role AS ENUM ('superadmin', 'webmaster');

CREATE TABLE users (
    id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email            VARCHAR(255) UNIQUE NOT NULL,
    hashed_password  TEXT NOT NULL,
    full_name        VARCHAR(100),
    role             user_role NOT NULL DEFAULT 'webmaster',
    is_active        BOOLEAN DEFAULT true,
    created_at       TIMESTAMPTZ DEFAULT NOW(),
    updated_at       TIMESTAMPTZ DEFAULT NOW(),
    last_login       TIMESTAMPTZ
);

-- Refresh tokens avec rotation
CREATE TABLE refresh_tokens (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash  TEXT NOT NULL UNIQUE,
    expires_at  TIMESTAMPTZ NOT NULL,
    revoked     BOOLEAN DEFAULT false,
    created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ══════════════════════════════════════════
-- UNIVERS PRODUITS YAB
-- 4 univers : Produits Frais | Desserts | Crèmes Glacées | Lait UHT
-- ══════════════════════════════════════════
CREATE TABLE universes (
    id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name         VARCHAR(100) NOT NULL,     -- ex: "Produits Frais YAB"
    slug         VARCHAR(100) UNIQUE NOT NULL,
    tagline      VARCHAR(255),              -- ex: "Le cœur de la nutrition quotidienne"
    description  TEXT,
    color_hex    VARCHAR(7),                -- couleur thématique de l'univers
    icon_key     VARCHAR(50),              -- clé d'icône (lucide ou custom)
    sort_order   INTEGER DEFAULT 0,
    is_active    BOOLEAN DEFAULT true,
    created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- ══════════════════════════════════════════
-- PRODUITS
-- ══════════════════════════════════════════
CREATE TABLE products (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    universe_id     UUID REFERENCES universes(id) ON DELETE SET NULL,
    name            VARCHAR(200) NOT NULL,
    slug            VARCHAR(200) UNIQUE NOT NULL,
    short_desc      VARCHAR(500),          -- accroche courte (card)
    description     TEXT,                  -- description longue (page détail)
    brand           VARCHAR(100),          -- YAB / Selja / Olà / Ice Vegas / Jedida
    weight_volume   VARCHAR(50),           -- ex: "70g", "200ml", "1L"
    is_featured     BOOLEAN DEFAULT false, -- mis en avant sur la home
    is_award_winner BOOLEAN DEFAULT false, -- badge "Saveurs de l'Année 2018"
    is_exclusive    BOOLEAN DEFAULT false, -- badge "Exclusivité nationale"
    tags            TEXT[],                -- ex: ["nomade", "chocolat", "zgougou"]
    nutritional_info JSONB,               -- valeurs nutritionnelles flexibles
    sort_order      INTEGER DEFAULT 0,
    is_active       BOOLEAN DEFAULT true,
    created_by      UUID REFERENCES users(id),
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ══════════════════════════════════════════
-- MÉDIAS (images + modèles 3D GLB)
-- ══════════════════════════════════════════
CREATE TYPE media_type AS ENUM ('image', 'glb');

CREATE TABLE media (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id      UUID REFERENCES products(id) ON DELETE CASCADE,
    type            media_type NOT NULL,
    original_name   VARCHAR(255) NOT NULL,
    storage_key     TEXT NOT NULL UNIQUE,  -- chemin MinIO
    public_url      TEXT NOT NULL,
    mime_type       VARCHAR(100),
    file_size       BIGINT,
    width           INTEGER,               -- px (images seulement)
    height          INTEGER,               -- px (images seulement)
    is_primary      BOOLEAN DEFAULT false,
    alt_text        VARCHAR(255),
    uploaded_by     UUID REFERENCES users(id),
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ══════════════════════════════════════════
-- PAGES DE CONTENU CMS
-- À propos, Qualité, Innovation, etc.
-- ══════════════════════════════════════════
CREATE TYPE page_status AS ENUM ('draft', 'published');

CREATE TABLE pages (
    id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title        VARCHAR(200) NOT NULL,
    slug         VARCHAR(200) UNIQUE NOT NULL,  -- ex: "a-propos", "qualite"
    content      TEXT,                          -- HTML riche (TipTap output)
    meta_desc    VARCHAR(300),                  -- SEO meta description
    cover_media_id UUID REFERENCES media(id),
    status       page_status DEFAULT 'draft',
    is_system    BOOLEAN DEFAULT false,         -- pages système non-supprimables
    updated_by   UUID REFERENCES users(id),
    created_at   TIMESTAMPTZ DEFAULT NOW(),
    updated_at   TIMESTAMPTZ DEFAULT NOW()
);

-- ══════════════════════════════════════════
-- AUDIT LOGS
-- ══════════════════════════════════════════
CREATE TABLE audit_logs (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id     UUID REFERENCES users(id),
    action      VARCHAR(100) NOT NULL,     -- ex: "product.create", "page.publish"
    resource    VARCHAR(100),
    resource_id UUID,
    details     JSONB,
    ip_address  INET,
    created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ══════════════════════════════════════════
-- INDEX
-- ══════════════════════════════════════════
CREATE INDEX idx_products_universe  ON products(universe_id);
CREATE INDEX idx_products_slug      ON products(slug);
CREATE INDEX idx_products_featured  ON products(is_featured) WHERE is_featured = true;
CREATE INDEX idx_media_product      ON media(product_id);
CREATE INDEX idx_pages_slug         ON pages(slug);
CREATE INDEX idx_pages_status       ON pages(status);
CREATE INDEX idx_audit_user         ON audit_logs(user_id);
CREATE INDEX idx_audit_created      ON audit_logs(created_at DESC);
CREATE INDEX idx_refresh_token_hash ON refresh_tokens(token_hash);
```

---

## 🔐 Sécurité — Architecture Complète

### Authentification JWT (Double Token avec rotation)

```
POST /api/v1/auth/login
  → Access Token  (JWT signé HS256, expire 15 min)
  → Refresh Token (opaque 64 bytes, hashé SHA-256 en DB, expire 7 jours)
  → Les deux en httpOnly cookies (pas en localStorage)

POST /api/v1/auth/refresh
  → Vérifie le refresh token en DB (non révoqué, non expiré)
  → Révoque l'ancien token
  → Émet un nouveau pair access + refresh (rotation complète)

POST /api/v1/auth/logout
  → Révoque le refresh token en DB → 204

GET  /api/v1/auth/me
  → Retourne le profil utilisateur connecté
```

### core/security.py

```python
from datetime import datetime, timedelta, timezone
import secrets, hashlib
from jose import jwt
from passlib.context import CryptContext
from app.core.config import settings

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def verify_password(plain: str, hashed: str) -> bool:
    return pwd_context.verify(plain, hashed)

def hash_password(password: str) -> str:
    return pwd_context.hash(password)

def create_access_token(user_id: str, role: str) -> str:
    payload = {
        "sub": user_id,
        "role": role,
        "type": "access",
        "exp": datetime.now(timezone.utc) + timedelta(minutes=15)
    }
    return jwt.encode(payload, settings.SECRET_KEY, algorithm="HS256")

def create_refresh_token() -> tuple[str, str]:
    """Retourne (token_brut_à_envoyer, hash_à_stocker_en_DB)"""
    token = secrets.token_urlsafe(64)
    token_hash = hashlib.sha256(token.encode()).hexdigest()
    return token, token_hash

def decode_access_token(token: str) -> dict:
    return jwt.decode(token, settings.SECRET_KEY, algorithms=["HS256"])
```

### RBAC — Permissions détaillées

| Action | webmaster | superadmin |
|---|:---:|:---:|
| Lire tous les produits/univers | ✅ | ✅ |
| Créer / modifier un produit | ✅ | ✅ |
| Supprimer un produit | ❌ | ✅ |
| Upload images & GLB | ✅ | ✅ |
| Supprimer des médias | ❌ | ✅ |
| Éditer pages de contenu (CMS) | ✅ | ✅ |
| Publier / dépublier une page | ❌ | ✅ |
| Gérer les utilisateurs admin | ❌ | ✅ |
| Consulter les audit logs | ❌ | ✅ |

```python
# core/dependencies.py
from fastapi import Depends, HTTPException, status
from app.models.user import UserRole

def require_role(*roles: UserRole):
    def checker(current_user = Depends(get_current_user)):
        if current_user.role not in roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Permission insuffisante"
            )
        return current_user
    return checker

# Exemples d'usage dans les routes :
# @router.delete("/{id}", dependencies=[Depends(require_role(UserRole.superadmin))])
# @router.post("/", dependencies=[Depends(require_role(UserRole.webmaster, UserRole.superadmin))])
```

### Validation Upload — Magic Bytes (anti-spoofing)

```python
import magic

ALLOWED_IMAGE_TYPES = {"image/jpeg", "image/png", "image/webp", "image/avif"}
ALLOWED_GLB_TYPES   = {"model/gltf-binary", "application/octet-stream"}
MAX_IMAGE_SIZE      = 10 * 1024 * 1024   # 10 MB
MAX_GLB_SIZE        = 100 * 1024 * 1024  # 100 MB (modèles 3D peuvent être lourds)

# Magic bytes GLB = 0x676C5446 ("glTF")
GLB_MAGIC_BYTES = b"glTF"

async def validate_image(file: UploadFile) -> bytes:
    content = await file.read()
    if len(content) > MAX_IMAGE_SIZE:
        raise HTTPException(413, "Image trop volumineuse (max 10MB)")
    real_type = magic.from_buffer(content[:16], mime=True)
    if real_type not in ALLOWED_IMAGE_TYPES:
        raise HTTPException(400, "Format d'image non autorisé")
    await file.seek(0)
    return content

async def validate_glb(file: UploadFile) -> bytes:
    content = await file.read()
    if len(content) > MAX_GLB_SIZE:
        raise HTTPException(413, "Modèle 3D trop volumineux (max 100MB)")
    # Vérification magic bytes GLB
    if content[:4] != GLB_MAGIC_BYTES:
        raise HTTPException(400, "Fichier GLB invalide")
    await file.seek(0)
    return content
```

### Middlewares & Headers Sécurité

```python
# main.py
from fastapi.middleware.cors import CORSMiddleware
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,  # jamais "*" en prod
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "PATCH"],
    allow_headers=["Authorization", "Content-Type"],
)

# Rate limiting sur login : 5 tentatives/minute
@router.post("/login")
@limiter.limit("5/minute")
async def login(request: Request, ...): ...
```

```nginx
# nginx.conf — Headers sécurité HTTP
add_header X-Content-Type-Options    "nosniff"          always;
add_header X-Frame-Options           "DENY"             always;
add_header X-XSS-Protection          "1; mode=block"    always;
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
add_header Referrer-Policy           "strict-origin-when-cross-origin" always;
add_header Content-Security-Policy   "default-src 'self'; img-src 'self' data: blob: https://your-minio-domain.com; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;" always;
```

---

## 🎨 Pages Publiques — Décomposition en Composants

### 1. HomePage (`/`)

```
<Navbar />
  ├── Logo YAB (SVG)
  ├── Liens navigation desktop
  ├── Bouton "Découvrir nos univers" (CTA)
  └── <MobileMenu /> (hamburger)

<HeroSection />
  ├── Headline : "YAB — L'Excellence Laitière, l'Inspiration au Quotidien"
  ├── Sous-titre institutionnel
  ├── CTA : "Découvrir nos univers"
  ├── Image héro (produit phare animé)
  └── Particules/splash laitiers (CSS animation)

<HighlightsSection />
  ├── Chiffre : "Depuis 1980"
  ├── Chiffre : "745 collaborateurs"
  ├── Chiffre : "60% de parts de marché (glaces)"
  └── Chiffre : "15% de parts de marché (yaourts)"

<UniversesSection />
  ├── Titre section
  └── Grid 2×2 → <UniverseCard /> × 4
      ├── 🥛 Produits Frais YAB
      ├── 🍮 Desserts Plaisir
      ├── 🍦 Crèmes Glacées Selja & Olà
      └── 🥛 Lait UHT YAB

<QualityBanner />
  ├── Badge : "ISO 22000:2005"
  ├── Badge : "Premier Agrément Sanitaire Tunisien"
  └── Texte engagement qualité

<AwardsBanner />
  ├── Logo "Saveurs de l'Année 2018"
  ├── Produits primés listés
  └── CTA vers /innovation

<Footer />
  ├── Logo + tagline
  ├── Liens rapides
  ├── Coordonnées GIPA (adresse, tél, email)
  └── Copyright Poulina Group Holding
```

### 2. UniversePage (`/univers/:slug`)

```
<Navbar />
<UniverseHero />
  ├── Nom de l'univers (ex: "Produits Frais YAB")
  ├── Tagline de l'univers
  └── Image de fond thématique

<ProductFilter />         ← Filtres par tags (brassé, aromatisé, nomade...)
<ProductGrid />
  └── <ProductCard /> × N
      ├── Image produit principale
      ├── Nom + poids/volume
      ├── Badge "Saveurs de l'Année" si is_award_winner
      ├── Badge "Exclusivité nationale" si is_exclusive
      └── Bouton "Voir le produit"

<Footer />
```

### 3. ProductDetailPage (`/produits/:slug`)

```
<Navbar />
<ProductDetail />
  ├── <ProductGallery />    ← Swiper.js multi-images
  ├── <Product3DViewer />   ← Viewer GLB si modèle disponible
  │     ├── Canvas @react-three/fiber
  │     ├── OrbitControls (rotation tactile)
  │     └── Fallback image si pas de GLB
  ├── <ProductInfo />
  │     ├── Badge univers coloré
  │     ├── Nom produit + marque (YAB/Selja/Olà)
  │     ├── Poids/volume
  │     ├── Description longue
  │     ├── Badges récompenses
  │     └── Informations nutritionnelles (accordion)
  └── <RelatedProducts />   ← 3-4 produits du même univers

<Footer />
```

### 4. AboutPage (`/a-propos`)

```
<Navbar />
<AboutHero />
  └── "GIPA : La Force d'un Leader au sein de Poulina Group Holding"

<StorySection />
  ├── Texte "Ancrée depuis 1980..."
  └── Image site de production Seltène/Grombalia

<KeyFiguresSection />
  ├── 745 collaborateurs
  ├── 60% parts de marché glaces
  ├── 15% parts de marché yaourts
  └── 53% parts de marché margarines (Jedida)

<PGHSection />
  ├── Présentation Poulina Group Holding (fondé 1967)
  ├── Intégration verticale
  └── Lien vers www.poulina.com

<Footer />
```

### 5. QualityPage (`/qualite`)

```
<Navbar />
<QualityHero />

<CertificationsSection />
  ├── Carte : ISO 22000:2005 (première en Tunisie)
  └── Carte : Premier agrément sanitaire lait & dérivés

<LabSection />
  ├── Titre : "Rigueur Scientifique en Laboratoire"
  ├── Acidité (14-17° Dornic)
  ├── pH (6.60 à 6.80)
  ├── Densité (min 1028)
  ├── Cryoscopie (point de congélation)
  └── Normes AFNOR (évaluation sensorielle)

<ProcessSection />
  └── Stérilisation UHT : 140°C / 4 secondes

<Footer />
```

### 6. InnovationPage (`/innovation`)

```
<Navbar />
<InnovationHero />

<AwardsSection />
  ├── "Saveurs de l'Année 2018"
  └── Produits primés : Mousse chocolat, Flan caramel, Crème dessert, Liégeois

<ExclusiveSection />
  ├── "Plaisir Zgougou" — seul producteur industriel en Tunisie
  └── "Plaisir à boire" — première crème dessert à boire (170g, chocolat & café)

<Footer />
```

### 7. ContactPage (`/contact`)

```
<Navbar />
<ContactHero />
<ContactGrid />
  ├── <ContactInfo />
  │     ├── Route de Sousse KM 25, 8085 Seltène, Grombalia
  │     ├── Siège : Ezahra, Tunisie
  │     ├── Tél : (+216) 71 381 760
  │     └── info@gipa.com.tn
  └── <ContactForm />
        ├── Nom complet
        ├── Email
        ├── Sujet (select : Général / Partenariat / Presse / Autre)
        └── Message (textarea + validation Zod)

<Footer />
```

### 8. NotFoundPage (`/404`)

```
Design thématique YAB — pot de yaourt vide + message humoristique
Bouton retour accueil
```

---

## 🔧 Backoffice Admin — Pages

> Route de base : `/admin` — protégé JWT + RoleGuard

### Layout Backoffice

```
<AdminLayout>
  ├── <Sidebar />
  │     ├── Logo YAB petit
  │     ├── Dashboard
  │     ├── Produits
  │     ├── Univers
  │     ├── Pages (CMS)
  │     ├── Médiathèque
  │     └── Utilisateurs (superadmin only — masqué sinon)
  ├── <TopBar />
  │     ├── Titre page courante
  │     ├── Badge rôle (SUPERADMIN / WEBMASTER)
  │     ├── Nom utilisateur + avatar initiales
  │     └── Bouton Déconnexion
  └── <Outlet />
```

### 1. LoginPage (`/admin/login`)

```
Logo YAB centré
Formulaire : email + password (show/hide)
Validation Zod côté client
Gestion erreurs : 401 mauvais mdp, 429 rate-limit atteint, 403 compte désactivé
Pas de "Mot de passe oublié" (backoffice interne — reset via superadmin)
Redirect si déjà connecté
```

### 2. DashboardPage (`/admin`)

```
Métriques (cards) :
  - Produits actifs
  - Univers configurés
  - Médias uploadés (images + GLB)
  - Pages publiées / en brouillon

Graphique : Produits par univers (Recharts — BarChart)
Activité récente : 10 dernières actions (audit log condensé)
Raccourcis rapides : "Ajouter un produit" / "Uploader un média"
```

### 3. ProductsPage (`/admin/produits`)

```
<DataTable />
  Colonnes : Image | Nom | Marque | Univers | Poids | Vedette | Actif | Actions
  Tri par colonne, pagination (20/page)

<SearchBar />              ← Filtre texte temps réel
<UniverseFilterSelect />   ← Dropdown univers

<ProductForm />            ← Modal/Drawer (création & édition)
  Onglet 1 — Informations
    ├── Nom du produit
    ├── Slug (auto-généré, éditable)
    ├── Marque (YAB / Selja / Olà / Ice Vegas)
    ├── Univers (select)
    ├── Poids / volume
    ├── Description courte (textarea 500 chars)
    ├── Description longue (TipTap rich text)
    └── Tags (input tag multi)

  Onglet 2 — Mise en avant
    ├── Produit vedette (toggle)
    ├── Produit primé "Saveurs de l'Année" (toggle)
    └── Exclusivité nationale (toggle)

  Onglet 3 — Médias
    ├── <MediaUploader />  ← Drag & drop multi-images (jpg/png/webp)
    │     └── Définir image principale (étoile)
    └── <GLBUploader />    ← Upload modèle 3D .glb
          └── Preview miniature 3D inline

  Onglet 4 — Nutrition (optionnel)
    └── Éditeur JSON flexible (paires clé/valeur)
```

### 4. UniversesPage (`/admin/univers`)

```
Liste des 4 univers (drag & drop pour réordonner avec dnd-kit)
CRUD : nom, slug, tagline, description, couleur (#hex picker), icône
Toggle actif/inactif
```

### 5. PagesPage (`/admin/pages`) — CMS Contenu

```
Liste des pages avec statut (Brouillon / Publié)
Pages système non-supprimables (À propos, Qualité, Innovation, Contact)
<PageEditor />
  ├── Titre de la page
  ├── Meta description SEO (max 300 chars + compteur)
  ├── Image de couverture (MediaUploader)
  └── Contenu riche (TipTap : titres, gras, listes, images, liens)

Actions :
  - Sauvegarder brouillon (webmaster)
  - Publier (superadmin)
  - Prévisualiser (ouvre /slug dans nouvel onglet)
```

### 6. MediaPage (`/admin/medias`)

```
Bibliothèque style grid (4 colonnes desktop, 2 mobile)
Filtres : Tous | Images | Modèles 3D (GLB)
Chaque carte :
  ├── Preview image ou icône 3D
  ├── Nom fichier + taille
  ├── Produit associé (lien)
  └── Bouton supprimer (superadmin only + confirmation)

Upload en masse (drag & drop zone)
Preview GLB inline au clic (modal avec viewer 3D)
```

### 7. UsersPage (`/admin/utilisateurs`) — superadmin only

```
Liste : avatar initiales | Nom | Email | Rôle | Statut | Dernière connexion
Créer un webmaster (email + mot de passe temporaire)
Modifier : nom, email, rôle
Désactiver/réactiver (jamais supprimer physiquement)
```

---

## 📡 API Endpoints (FastAPI)

### Auth

```
POST   /api/v1/auth/login              → { access_token } + cookie refresh_token
POST   /api/v1/auth/refresh            → { access_token } + nouveau cookie
POST   /api/v1/auth/logout             → 204 + révocation DB
GET    /api/v1/auth/me                 → UserSchema
```

### Public — Univers

```
GET    /api/v1/universes               → Liste des univers actifs
GET    /api/v1/universes/{slug}        → Détail univers + ses produits
```

### Public — Produits

```
GET    /api/v1/products                → Liste paginée (?universe=&featured=&tag=)
GET    /api/v1/products/{slug}         → Détail produit + médias
```

### Public — Pages CMS

```
GET    /api/v1/pages/{slug}            → Contenu HTML de la page publiée
```

### Admin — Produits

```
GET    /api/v1/admin/products          → Liste complète (actifs + inactifs)
POST   /api/v1/admin/products          → Créer (webmaster+)
PUT    /api/v1/admin/products/{id}     → Modifier (webmaster+)
PATCH  /api/v1/admin/products/{id}/toggle        → Activer/désactiver
PATCH  /api/v1/admin/products/{id}/featured      → Toggle vedette
DELETE /api/v1/admin/products/{id}     → Supprimer (superadmin only)
```

### Admin — Univers

```
GET    /api/v1/admin/universes
POST   /api/v1/admin/universes
PUT    /api/v1/admin/universes/{id}
PATCH  /api/v1/admin/universes/reorder → Body: [{id, sort_order}]
DELETE /api/v1/admin/universes/{id}    → superadmin only
```

### Admin — Médias

```
POST   /api/v1/admin/media/upload-image → multipart/form-data
POST   /api/v1/admin/media/upload-glb   → multipart/form-data
PATCH  /api/v1/admin/media/{id}/primary → Définir comme image principale
DELETE /api/v1/admin/media/{id}          → superadmin only
GET    /api/v1/admin/media               → Liste paginée (?type=image|glb)
```

### Admin — Pages CMS

```
GET    /api/v1/admin/pages
GET    /api/v1/admin/pages/{id}
PUT    /api/v1/admin/pages/{id}          → Sauvegarder (webmaster+)
PATCH  /api/v1/admin/pages/{id}/publish  → Publier (superadmin only)
PATCH  /api/v1/admin/pages/{id}/unpublish
```

### Admin — Utilisateurs (superadmin)

```
GET    /api/v1/admin/users
POST   /api/v1/admin/users
PATCH  /api/v1/admin/users/{id}
PATCH  /api/v1/admin/users/{id}/toggle-active
```

### Admin — Audit

```
GET    /api/v1/admin/audit-logs         → Paginé, filtrable par action/user/date
```

---

## 📦 Dépendances

### Backend (requirements.txt)

```txt
fastapi==0.111.0
uvicorn[standard]==0.29.0
sqlalchemy==2.0.30
alembic==1.13.1
asyncpg==0.29.0
pydantic-settings==2.2.1
python-jose[cryptography]==3.3.0
passlib[bcrypt]==1.7.4
python-multipart==0.0.9
pillow==10.3.0
python-magic==0.4.27
boto3==1.34.0
redis==5.0.4
slowapi==0.1.9
pytest==8.2.0
pytest-asyncio==0.23.6
httpx==0.27.0
```

### Frontend (package.json)

```json
{
  "dependencies": {
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "react-router-dom": "^6.23.0",
    "axios": "^1.7.0",
    "zustand": "^4.5.0",
    "react-hook-form": "^7.51.0",
    "zod": "^3.23.0",
    "@hookform/resolvers": "^3.4.0",
    "@react-three/fiber": "^8.16.0",
    "@react-three/drei": "^9.105.0",
    "three": "^0.164.0",
    "@tiptap/react": "^2.4.0",
    "@tiptap/starter-kit": "^2.4.0",
    "@tiptap/extension-image": "^2.4.0",
    "@tiptap/extension-link": "^2.4.0",
    "swiper": "^11.1.0",
    "@dnd-kit/core": "^6.1.0",
    "@dnd-kit/sortable": "^8.0.0",
    "recharts": "^2.12.0",
    "lucide-react": "^0.379.0",
    "react-hot-toast": "^2.4.1",
    "react-dropzone": "^14.2.3",
    "tailwindcss": "^3.4.0",
    "clsx": "^2.1.1",
    "date-fns": "^3.6.0"
  },
  "devDependencies": {
    "vite": "^5.2.0",
    "@vitejs/plugin-react": "^4.2.0",
    "vitest": "^1.6.0",
    "@testing-library/react": "^15.0.0",
    "playwright": "^1.44.0",
    "eslint": "^9.0.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0"
  }
}
```

---

## 🐳 Docker Compose

```yaml
version: "3.9"

services:
  postgres:
    image: postgres:16-alpine
    restart: unless-stopped
    environment:
      POSTGRES_DB: yab_gipa
      POSTGRES_USER: ${DB_USER}
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - pgdata:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  redis:
    image: redis:7-alpine
    restart: unless-stopped
    ports:
      - "6379:6379"

  minio:
    image: minio/minio
    restart: unless-stopped
    command: server /data --console-address ":9001"
    environment:
      MINIO_ROOT_USER: ${MINIO_USER}
      MINIO_ROOT_PASSWORD: ${MINIO_PASSWORD}
    ports:
      - "9000:9000"
      - "9001:9001"
    volumes:
      - miniodata:/data

  backend:
    build: ./backend
    restart: unless-stopped
    command: uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
    volumes:
      - ./backend:/app
    ports:
      - "8000:8000"
    env_file: ./backend/.env
    depends_on:
      - postgres
      - redis
      - minio

  frontend:
    build: ./frontend
    restart: unless-stopped
    command: npm run dev -- --host
    volumes:
      - ./frontend:/app
      - /app/node_modules
    ports:
      - "5173:5173"
    environment:
      - VITE_API_URL=http://localhost:8000

volumes:
  pgdata:
  miniodata:
```

---

## ⚙️ Variables d'Environnement

### backend/.env.example

```env
APP_ENV=development
SECRET_KEY=remplacer-par-openssl-rand-hex-32

# CORS
ALLOWED_ORIGINS=http://localhost:5173

# PostgreSQL
DB_HOST=postgres
DB_PORT=5432
DB_NAME=yab_gipa
DB_USER=postgres
DB_PASSWORD=changeme

# Redis
REDIS_URL=redis://redis:6379/0

# MinIO (stockage médias)
MINIO_ENDPOINT=minio:9000
MINIO_ACCESS_KEY=minioadmin
MINIO_SECRET_KEY=changeme
MINIO_BUCKET=yab-media
MINIO_USE_SSL=false
PUBLIC_MEDIA_URL=http://localhost:9000/yab-media

# Tokens
ACCESS_TOKEN_EXPIRE_MINUTES=15
REFRESH_TOKEN_EXPIRE_DAYS=7
RATE_LIMIT_LOGIN=5/minute
```

---

## 🗺️ Routes React Router v6

```jsx
const router = createBrowserRouter([
  // ─── PUBLIC ─────────────────────────────────
  { path: "/",                    element: <HomePage /> },
  { path: "/univers/:slug",       element: <UniversePage /> },
  { path: "/produits/:slug",      element: <ProductDetailPage /> },
  { path: "/a-propos",            element: <AboutPage /> },
  { path: "/qualite",             element: <QualityPage /> },
  { path: "/innovation",          element: <InnovationPage /> },
  { path: "/contact",             element: <ContactPage /> },
  { path: "*",                    element: <NotFoundPage /> },

  // ─── ADMIN ──────────────────────────────────
  { path: "/admin/login",         element: <LoginPage /> },
  {
    path: "/admin",
    element: <ProtectedRoute><AdminLayout /></ProtectedRoute>,
    children: [
      { index: true,              element: <DashboardPage /> },
      { path: "produits",         element: <ProductsPage /> },
      { path: "univers",          element: <UniversesPage /> },
      { path: "pages",            element: <PagesPage /> },
      { path: "medias",           element: <MediaPage /> },
      {
        path: "utilisateurs",
        element: (
          <RoleGuard allowedRoles={["superadmin"]}>
            <UsersPage />
          </RoleGuard>
        )
      }
    ]
  }
]);
```

---

## 📱 Mobile-First — Points d'Attention YAB

```
Mobile (< 640px)
  ├── UniversesSection : 1 colonne, cartes empilées
  ├── ProductGrid : 1 colonne
  ├── Product3DViewer : désactivé si touch device (useMediaQuery)
  │     └── Fallback : galerie images swipeable (Swiper touch)
  ├── Navbar : hamburger → drawer plein écran
  ├── Admin Sidebar : drawer avec overlay
  ├── DataTable : scroll horizontal, colonnes prioritaires (Nom + Actions)
  └── ProductForm : onglets empilés en accordion

Tablet (640px – 1024px)
  ├── ProductGrid : 2 colonnes
  └── UniversesSection : 2×2 grid

Desktop (> 1024px)
  ├── ProductGrid : 3-4 colonnes
  ├── Admin Sidebar : fixe 260px
  └── Product3DViewer : actif avec OrbitControls
```

---

## ✅ Checklist Sécurité Production

- [ ] `SECRET_KEY` générée : `openssl rand -hex 32`
- [ ] HTTPS via Nginx + Certbot (Let's Encrypt)
- [ ] CORS restreint au domaine de production uniquement
- [ ] Rate limiting 5/min sur `/auth/login`
- [ ] Cookies `httpOnly`, `Secure`, `SameSite=Strict`
- [ ] Validation magic bytes sur tous les uploads
- [ ] Taille max fichiers configurée dans Nginx (`client_max_body_size 110M`)
- [ ] Variables d'env hors Git (`.gitignore` + secret manager en prod)
- [ ] Headers sécurité HTTP dans Nginx (CSP, HSTS, X-Frame-Options)
- [ ] Audit logs actifs pour toutes les actions sensibles
- [ ] Backups PostgreSQL automatisés (cron daily + stockage externe)
- [ ] Monitoring erreurs Sentry (backend + frontend)
- [ ] MinIO bucket en accès privé (URLs présignées pour médias privés)
- [ ] Images Docker non-root user

---

## 🚀 Démarrage Rapide

```bash
# 1. Cloner
git clone https://github.com/your-org/yab-gipa.git && cd yab-gipa

# 2. Variables d'environnement
cp backend/.env.example backend/.env
# Éditer backend/.env avec vos valeurs

# 3. Lancer les services
docker-compose up -d

# 4. Migrations base de données
docker-compose exec backend alembic upgrade head

# 5. Créer le premier superadmin
docker-compose exec backend python -m app.scripts.create_superadmin
# → Saisir email + mot de passe interactivement

# 6. Accès
# Site public  : http://localhost:5173
# Backoffice   : http://localhost:5173/admin/login
# API Docs     : http://localhost:8000/docs
# MinIO UI     : http://localhost:9001
```

---

*Spécification YAB/GIPA — Architecture v1.0*  
*Client : Générale Industrielle des Produits Alimentaires — Poulina Group Holding*  
*Mise à jour : 2025*
