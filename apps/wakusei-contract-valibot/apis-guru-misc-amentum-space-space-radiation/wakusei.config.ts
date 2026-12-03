import { defineConfig } from 'wakusei'

// Space Radiation API 1.1.2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amentum.space/space_radiation/1.1.2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amentum.space/space_radiation/1.1.2/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
