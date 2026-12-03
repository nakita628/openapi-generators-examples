import { defineConfig } from 'wakusei'

export default defineConfig({
  // OPTIMADE API 1.1.0~develop, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/optimade.local/1.1.0~develop/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/optimade.local/1.1.0~develop/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
