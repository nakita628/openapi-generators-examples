import { defineConfig } from 'wakusei'

export default defineConfig({
  // obono RKSV API 1.4.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/obono.at/1.4.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/obono.at/1.4.0.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
