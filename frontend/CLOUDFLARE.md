# Cloudflare Pages — legacy SPA note
# Prefer dashboard settings + public/_redirects (copied into dist on build).
#
# Dashboard (Cloudflare Pages → Settings → Builds):
#   Root directory:     frontend
#   Build command:      npm run build
#   Build output dir:   dist
#   Node version:       22 (or 20)
#
# Do NOT set output to "." or the repo root — that publishes source
# index.html with /src/main.tsx and breaks module MIME types.
