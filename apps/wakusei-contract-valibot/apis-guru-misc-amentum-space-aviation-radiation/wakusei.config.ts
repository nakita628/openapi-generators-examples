import { defineConfig } from 'wakusei'

export default defineConfig({
  // Aviation Radiation API 1.5.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amentum.space/aviation_radiation/1.5.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amentum.space/aviation_radiation/1.5.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
