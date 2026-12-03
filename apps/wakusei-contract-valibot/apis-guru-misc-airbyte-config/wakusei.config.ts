import { defineConfig } from 'wakusei'

// Airbyte Configuration API 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/airbyte.local/config/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/airbyte.local/config/1.0.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
