import { defineConfig } from 'wakusei'

// Einstein Vision and Einstein Language 2.0.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/salesforce.local/einstein/2.0.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/salesforce.local/einstein/2.0.1/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
