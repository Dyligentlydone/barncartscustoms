#!/bin/bash
set -e

echo "==> Applying database schema..."
npx prisma db push --skip-generate

# Seed the persistent volume with the starter media committed in the repo
# (no-clobber: never overwrite files uploaded through the admin)
if [ -n "$UPLOAD_ROOT" ] && [ "$UPLOAD_ROOT" != "$(pwd)/uploads" ]; then
  echo "==> Syncing starter media into $UPLOAD_ROOT..."
  mkdir -p "$UPLOAD_ROOT"
  cp -rn uploads/. "$UPLOAD_ROOT/" 2>/dev/null || true
fi

echo "==> Seeding database (skips records that already exist)..."
npx tsx prisma/seed.ts

echo "==> Starting server..."
exec npx next start
