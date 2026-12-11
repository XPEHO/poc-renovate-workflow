# poc-renovate-workflow

Workflow GitHub Actions centralisé pilotant **Renovate** (image officielle `ghcr.io/renovatebot/renovate:full`) pour maintenir les dépendances des 4 projets POC de façon **groupée** et **sécurisée**, sans fichier `renovate.json` dans les repos cibles.

## Projets gérés

| Projet | Stack |
|--------|-------|
| [`XPEHO/poc-renovate-java`](https://github.com/XPEHO/poc-renovate-java) | Maven + Spring Boot 4 |
| [`XPEHO/poc-renovate-node`](https://github.com/XPEHO/poc-renovate-node) | Node + Vue 3 |
| [`XPEHO/poc-renovate-python`](https://github.com/XPEHO/poc-renovate-python) | Python 3.7 + pandas |
| [`XPEHO/poc-renovate-rust`](https://github.com/XPEHO/poc-renovate-rust) | Rust + Actix-web |

## Règles de configuration (`config.js`)

- **Gestion centralisée** : `onboarding: false`, `requireConfig: 'ignored'` (les repos cibles n'ont besoin d'aucune configuration locale).
- **Exclusion des majeures** : `matchUpdateTypes: ['major']` → `enabled: false`.
- **PR groupées** : `matchUpdateTypes: ['minor', 'patch']` → une seule PR groupée (`all-minor-patch`) par repository.
- **Sécurité & contrôle** :
  - `minimumReleaseAge: '7 days'` (protection contre les packages compromis fraîchement publiés)
  - `automerge: false` (revue humaine obligatoire)
  - `vulnerabilityAlerts: { enabled: true }`
  - `dependencyDashboard: true`
  - `prConcurrentLimit: 4`, `prHourlyLimit: 4`

## Installation

### 1. Créer le token (`RENOVATE_TOKEN`)

Créer un **Fine-grained PAT** depuis https://github.com/settings/personal-access-tokens/new :

- **Resource owner** : `XPEHO`
- **Repository access** : `Only select repositories` → sélectionner :
  - `poc-renovate-java`
  - `poc-renovate-node`
  - `poc-renovate-python`
  - `poc-renovate-rust`
- **Repository permissions** :
  - `Contents` : Read and write
  - `Pull requests` : Read and write
  - `Issues` : Read and write *(requis pour le Dependency Dashboard)*
  - `Metadata` : Read-only *(automatique)*

> Si l'organisation `XPEHO` impose une validation admin des Fine-grained PAT, approuver le token ici :
> https://github.com/organizations/XPEHO/settings/personal-access-tokens
>
> *En production, privilégier une **GitHub App** d'organisation (https://github.com/organizations/XPEHO/settings/apps/new) pour ne pas lier le token à un compte personnel.*

### 2. Ajouter le secret dans ce repository

```bash
gh secret set RENOVATE_TOKEN -R XPEHO/poc-renovate-workflow
```

## Exécution

Le workflow `.github/workflows/renovate.yml` tourne automatiquement chaque lundi à 08h00 UTC et peut être déclenché manuellement.

### 1. Test à blanc (`dry_run=full`)

Via l'UI GitHub (**Actions → Renovate → Run workflow → `dry_run: full`**) ou en CLI :

```bash
gh workflow run renovate.yml -R XPEHO/poc-renovate-workflow -f dry_run=full
```

### 2. Exécution réelle (création des PR groupées)

```bash
gh workflow run renovate.yml -R XPEHO/poc-renovate-workflow -f dry_run=false
```

Suivre l'exécution :

```bash
gh run watch -R XPEHO/poc-renovate-workflow
```
