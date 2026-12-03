import { defineConfig } from 'wakusei'

// Gravity API 1.1.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amentum.space/gravity/1.1.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amentum.space/gravity/1.1.1/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
