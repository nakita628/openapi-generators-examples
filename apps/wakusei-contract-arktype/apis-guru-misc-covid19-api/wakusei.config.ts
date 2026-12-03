import { defineConfig } from 'wakusei'

export default defineConfig({
  // COVID-19 data API 1.2.6, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/covid19-api.com/1.2.6/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/covid19-api.com/1.2.6/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
