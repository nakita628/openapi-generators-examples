import { defineConfig } from 'wakusei'

export default defineConfig({
  // Rumble API (deprecated) 2.15.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/rumble.run/2.15.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/rumble.run/2.15.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
