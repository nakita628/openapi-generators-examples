import { defineConfig } from 'wakusei'

// DRACOON API 4.42.2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/dracoon.team/4.42.2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/dracoon.team/4.42.2/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
