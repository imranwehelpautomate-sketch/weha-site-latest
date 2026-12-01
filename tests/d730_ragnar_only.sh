#!/usr/bin/env bash
# D730 check: the live site is Ragnar only. Parked pages are gone from main,
# old URLs redirect, no services words or founding price leak into live copy.
cd "$(dirname "$0")/../frontend" || exit 2
fail=0; bad(){ echo "FAIL: $*"; fail=1; }

for p in Services AIWorkforce Audit ReadinessCheck Work Resources ResourceWorkbooks ResourceWorkflows ResourceEbooks; do
  [ -e "src/pages/$p.jsx" ] && bad "parked page still on main: $p.jsx"
done
for r in /services /custom-automation /ai-workforce /audit /readiness-check /success-stories /work /resources "/resources/\*"; do
  grep -qE "^${r}[[:space:]]+/[a-z-]*[[:space:]]+301" public/_redirects || bad "no 301 for $r"
done
# Live copy must not carry the services offer, Selena (D732) or a price (D733).
hits=$(grep -rniE "custom automation|custom build|ai workforce|n8n|zapier|readiness check|free ai audit|playbook|selena|14,085|20,121|20,000|nine (ai )?specialists" src public/index.html public/llms.txt public/manifest.json 2>/dev/null)
[ -n "$hits" ] && bad "services words left:" && echo "$hits" | cut -c1-160 | head -20
[ "$(grep -c '<loc>' public/sitemap.xml)" = 6 ] || bad "sitemap should list 6 URLs"
grep -q '"US"' src/lib/seoSchemas.js && grep -q '"CA"' src/lib/seoSchemas.js || bad "schema areaServed missing US/CA"
grep -qE '"(AE|AU|SG)"' src/lib/seoSchemas.js && bad "schema still serves AE/AU/SG"
grep -q "Pune" src/components/Footer.jsx || bad "footer lacks Pune"
ls public/founders 2>/dev/null | grep -qi selena && bad "selena photo still shipped"
[ $fail = 0 ] && echo "PASS d730_ragnar_only" ; exit $fail
