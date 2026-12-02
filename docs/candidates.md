# Candidates

Backlog for the [daily routine](./daily-routine.md). [openapi/sources.json](../openapi/sources.json) is the
source of truth for what has been added; this file only holds what to take first and what has been ruled out.

The documents come from the README of [hono-takibi-examples](https://github.com/nakita628/hono-takibi-examples),
in its order: the well-known OpenAPI 3.x documents hono-takibi is checked against (the first five here came
from there too), so one document can be compared across the generators. `bun scripts/sources.ts next 3` prints
the next three as `<name>\t<url>`: Pending first, then the README rows, skipping the documents already in
openapi/sources.json and every name or URL listed under Rejected.

## Pending

Taken before the README rows. One line per document: `- name | URL | note`.

## Rejected

Do not try these again. One line per document: `- name | URL | reason`.

- cloudflare | https://raw.githubusercontent.com/cloudflare/api-schemas/main/openapi.json | 28.3 MB, over the 25 MB limit of scripts/sources.ts (probe exit 5, 2026-11-23)
- digitalocean | https://api-engineering.nyc3.digitaloceanspaces.com/spec-ci/DigitalOcean-public.v2.yaml | examples contain `-----BEGIN PRIVATE KEY-----` five times, including PEM bodies, which push protection may block; probe exit 0, 4.58 MB (2026-12-01)
- github | https://raw.githubusercontent.com/github/rest-api-description/main/descriptions/api.github.com/api.github.com.json | examples hold token-like strings (`ghp_…`, `gho_…`, `ghs_…`, `github_pat_…`, an RSA private key header) that push protection may block; probe exit 0, 13.61 MB (2026-11-24)
- datadog | https://raw.githubusercontent.com/DataDog/datadog-api-client-typescript/master/.generator/schemas/v2/openapi.yaml | examples contain a private key, which push protection may block
- okta | https://raw.githubusercontent.com/okta/okta-management-openapi-spec/master/dist/current/management-minimal.yaml | examples contain a private key, which push protection may block
- square | https://raw.githubusercontent.com/square/connect-api-specification/master/api.json | cannot be parsed: Missing $ref pointer "#/components/schemas/AppFeeAllocation". Token "AppFeeAllocation" does not exist.
- grafana | https://raw.githubusercontent.com/grafana/grafana/main/public/openapi3.json | examples contain a Grafana token (glsa_) that push protection may block
- msgraph | https://raw.githubusercontent.com/microsoftgraph/msgraph-metadata/master/openapi/v1.0/openapi.yaml | 42.9 MB, over 25 MB
- vault | https://raw.githubusercontent.com/hashicorp/vault-client-go/main/openapi.json | examples contain a private key, which push protection may block
- hetzner | https://docs.hetzner.cloud/cloud.spec.json | examples contain a private key, which push protection may block
- linode | https://raw.githubusercontent.com/linode/linode-api-docs/development/openapi.json | examples contain a private key, which push protection may block
- github-next | https://raw.githubusercontent.com/github/rest-api-description/main/descriptions-next/api.github.com/api.github.com.json | examples contain a private key, which push protection may block
- hyperswitch | https://raw.githubusercontent.com/juspay/hyperswitch/main/api-reference/v1/openapi_spec_v1.json | examples contain a private key, which push protection may block
- authelia | https://raw.githubusercontent.com/authelia/authelia/master/api/openapi.yml | cannot be parsed: YAML Parse error: Unexpected token
- wazuh | https://raw.githubusercontent.com/wazuh/wazuh/main/api/api/spec/spec.yaml | cannot be parsed: YAML Parse error: Unexpected character
- vonage-application-v2 | https://raw.githubusercontent.com/APIs-guru/openapi-directory/main/APIs/nexmo.com/application.v2/2.1.4/openapi.yaml | examples contain a private key, which push protection may block
- google-apis-appengine | https://api.apis.guru/v2/specs/googleapis.com/appengine/v1beta/openapi.yaml | examples contain a private key, which push protection may block
- apis-guru-misc-digitalocean | https://api.apis.guru/v2/specs/digitalocean.com/2.0/openapi.yaml | examples contain a private key, which push protection may block
- apis-guru-misc-hetzner-cloud | https://api.apis.guru/v2/specs/hetzner.cloud/1.0.0/openapi.yaml | examples contain a private key, which push protection may block
- apis-guru-misc-linode | https://api.apis.guru/v2/specs/linode.com/4.145.0/openapi.yaml | examples contain a private key, which push protection may block
- apis-guru-misc-microsoft-graph-beta | https://api.apis.guru/v2/specs/microsoft.com/graph-beta/1.0.1/openapi.yaml | 55.7 MB, over 25 MB
- apis-guru-misc-opensuse-org-obs | https://api.apis.guru/v2/specs/opensuse.org/obs/2.10.50/openapi.yaml | examples contain a token-like string (ghp_…) that push protection may block
- apis-guru-misc-spotify | https://api.apis.guru/v2/specs/spotify.com/1.0.0/openapi.yaml | cannot be parsed: HTTP 404 for https://api.apis.guru/v2/specs/spotify.com/policies.yaml
- k6-extension-registry | https://raw.githubusercontent.com/grafana/k6-extension-registry/main/openapi.yaml | cannot be parsed: HTTP 404 for https://raw.githubusercontent.com/grafana/k6-extension-registry/main/registry.schema.json
- novu | https://api.novu.co/openapi.json | examples contain a Grafana token (glsa_) that push protection may block
- workos | https://raw.githubusercontent.com/workos/openapi-spec/main/spec/open-api-spec.yaml | examples contain a private key, which push protection may block
- telnyx | https://raw.githubusercontent.com/team-telnyx/openapi/master/openapi/spec3.json | examples contain a private key, which push protection may block
- ably-control | https://raw.githubusercontent.com/ably/open-specs/main/definitions/control-v1.yaml | examples contain a private key, which push protection may block
- kong | https://raw.githubusercontent.com/Kong/developer.konghq.com/main/api-specs/gateway/admin-oss/3.9/openapi.yaml | examples contain a private key, which push protection may block
- stytch | https://raw.githubusercontent.com/stytchauth/stytch-openapi/main/openapi.yml | examples contain a private key, which push protection may block
- apache-gravitino | https://raw.githubusercontent.com/apache/gravitino/main/docs/open-api/openapi.yaml | cannot be parsed: Error parsing https://raw.githubusercontent.com/apache/gravitino/main/docs/open-api/openapi.yaml: deficient indentation (522:11)
