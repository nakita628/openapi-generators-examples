import { defineConfig } from 'wakusei'

// Safe Browsing API v4, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/safebrowsing/v4/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/safebrowsing/v4/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
