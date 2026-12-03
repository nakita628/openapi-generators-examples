import { defineConfig } from 'wakusei'

// Viator API Documentation &amp; Specification – Merchant Partners 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/viator.com/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/viator.com/1.0.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
