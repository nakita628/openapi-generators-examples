import { defineConfig } from 'wakusei'

export default defineConfig({
  // Intelligent Search API 0.1.12, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/vtex.local/Intelligent-Search-API/0.1.12/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/vtex.local/Intelligent-Search-API/0.1.12/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
