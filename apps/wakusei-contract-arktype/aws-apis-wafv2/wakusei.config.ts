import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS WAFV2 2019-07-29, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/wafv2/2019-07-29/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/wafv2/2019-07-29/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
