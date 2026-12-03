import { defineConfig } from 'wakusei'

// Aviation Radiation API 1.5.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amentum.space/aviation_radiation/1.5.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amentum.space/aviation_radiation/1.5.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
