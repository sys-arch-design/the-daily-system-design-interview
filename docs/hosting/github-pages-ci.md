# Hosting MkDocs on GitHub Pages

This repository deploys automatically via `.github/workflows/docs.yml` on every push to `main` and validates pull requests with `mkdocs build --strict`.

## One-Time Setup

1. Ensure the repository is **Public** (or on **GitHub Enterprise Cloud** if you require a private website).
2. Go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. Under **Settings → Branches**, protect `main` and require the **`Build & Validate Docs`** status check to pass before merging.

## Enterprise Note on SharePoint

SharePoint Online blocks arbitrary JavaScript execution in document libraries and cannot host a live MkDocs site directly. For enterprise teams using M365, deploy the static `site/` output to **Azure Static Web Apps** behind Microsoft Entra ID (or GitHub Enterprise Pages), then link that SSO-protected URL from SharePoint.
