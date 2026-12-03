import { defineConfig } from 'wakusei'

export default defineConfig({
  // Redshift Data API Service 2019-12-20, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/redshift-data/2019-12-20/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/redshift-data/2019-12-20/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
