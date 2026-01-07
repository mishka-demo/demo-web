#!/bin/sh
set -eu
test -f index.html
grep -q '<title>' index.html
grep -q 'API_URL' .env.example
echo "Site check passed"
