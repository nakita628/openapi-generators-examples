import { defineConfig } from 'wakusei'

export default defineConfig({
  // Space Radiation API 1.1.2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amentum.space/space_radiation/1.1.2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amentum.space/space_radiation/1.1.2/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
