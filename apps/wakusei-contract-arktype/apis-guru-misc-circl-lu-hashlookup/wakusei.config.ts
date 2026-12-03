import { defineConfig } from 'wakusei'

export default defineConfig({
  // hashlookup CIRCL API 1.2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/circl.lu/hashlookup/1.2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/circl.lu/hashlookup/1.2/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
