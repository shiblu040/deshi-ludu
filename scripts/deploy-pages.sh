#!/usr/bin/env bash
# Publish www/ to the gh-pages branch, which GitHub Pages serves at
# https://<owner>.github.io/<repo>/  (the iPhone / web version).
# Uses the credentials actions/checkout already set up for this repository.
set -euo pipefail
ROOT="$(pwd)"
rm -rf /tmp/pages && cp -r www /tmp/pages
cd /tmp/pages
git init -q
git checkout -q -b gh-pages
git add -A
git -c user.name="github-actions[bot]" -c user.email="41898282+github-actions[bot]@users.noreply.github.com" commit -qm "Web app build ${GITHUB_RUN_NUMBER:-local}"
cd "$ROOT"
git fetch -q /tmp/pages gh-pages
git push -f origin FETCH_HEAD:refs/heads/gh-pages
echo "web app published to gh-pages"
