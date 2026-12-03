import { defineConfig } from 'wakusei'

// FastAPI 0.1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/botschaft.local/0.1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/botschaft.local/0.1.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
