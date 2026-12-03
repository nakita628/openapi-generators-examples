import { defineConfig } from 'wakusei'

// DocuSign REST API v2.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/docusign.net/v2.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/docusign.net/v2.1/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
