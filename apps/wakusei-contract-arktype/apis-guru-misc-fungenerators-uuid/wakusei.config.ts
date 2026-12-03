import { defineConfig } from 'wakusei'

export default defineConfig({
  // UUID Generation API 1.5, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/fungenerators.com/uuid/1.5/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/fungenerators.com/uuid/1.5/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
