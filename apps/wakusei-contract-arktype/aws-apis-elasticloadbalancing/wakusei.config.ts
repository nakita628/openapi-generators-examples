import { defineConfig } from 'wakusei'

export default defineConfig({
  // Elastic Load Balancing 2012-06-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/elasticloadbalancing/2012-06-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/elasticloadbalancing/2012-06-01/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
