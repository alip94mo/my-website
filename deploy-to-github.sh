#!/bin/bash
# Run this AFTER creating the repo on GitHub.
# Usage: ./deploy-to-github.sh YOUR_GITHUB_USERNAME YOUR_REPO_NAME
# Example: ./deploy-to-github.sh jane my-portfolio

if [ -z "$1" ] || [ -z "$2" ]; then
  echo "Usage: ./deploy-to-github.sh YOUR_GITHUB_USERNAME YOUR_REPO_NAME"
  echo "Example: ./deploy-to-github.sh jane my-portfolio"
  exit 1
fi

USER="$1"
REPO="$2"
URL="https://github.com/${USER}/${REPO}.git"

cd "$(dirname "$0")"

if git remote get-url origin 2>/dev/null; then
  git remote set-url origin "$URL"
else
  git remote add origin "$URL"
fi

echo "Pushing to $URL ..."
git push -u origin main

echo ""
echo "Done! Enable GitHub Pages:"
echo "  1. Open https://github.com/${USER}/${REPO}/settings/pages"
echo "  2. Source: Deploy from a branch"
echo "  3. Branch: main, Folder: / (root), Save"
echo "  4. Your site: https://${USER}.github.io/${REPO}/"
