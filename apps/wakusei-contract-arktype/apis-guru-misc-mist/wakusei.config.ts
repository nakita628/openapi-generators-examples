import { defineConfig } from 'wakusei'

export default defineConfig({
  // Mist API 0.36.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/mist.com/0.36.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/mist.com/0.36.1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
