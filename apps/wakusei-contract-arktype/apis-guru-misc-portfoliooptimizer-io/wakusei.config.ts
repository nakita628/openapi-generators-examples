import { defineConfig } from 'wakusei'

export default defineConfig({
  // Portfolio Optimizer 1.0.9, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/portfoliooptimizer.io/1.0.9/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/portfoliooptimizer.io/1.0.9/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
