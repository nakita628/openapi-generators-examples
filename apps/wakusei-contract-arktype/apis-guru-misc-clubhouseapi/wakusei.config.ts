import { defineConfig } from 'wakusei'

export default defineConfig({
  // Clubhouse API 1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/clubhouseapi.com/1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/clubhouseapi.com/1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
