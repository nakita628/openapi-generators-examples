import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Price List Service 2017-10-15, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/pricing/2017-10-15/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/pricing/2017-10-15/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
