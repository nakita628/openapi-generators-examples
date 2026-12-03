import { defineConfig } from 'wakusei'

export default defineConfig({
  // Otoroshi Admin API 1.5.0-dev, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/maif.local/otoroshi/1.5.0-dev/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/maif.local/otoroshi/1.5.0-dev/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
