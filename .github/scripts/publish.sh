#!/usr/bin/env bash

set -euo pipefail

# Remove the .npmrc file to prevent publishing from the CI
rm "$HOME/.npmrc"

pnpm publish -r
