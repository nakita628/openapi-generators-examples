import { defineConfig } from 'wakusei'

export default defineConfig({
  // IP geolocation API 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/abstractapi.com/geolocation/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/abstractapi.com/geolocation/1.0.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
