import { defineConfig } from 'wakusei'

// Portfolio Optimizer 1.0.9, official OpenAPI spec:
// https://api.apis.guru/v2/specs/portfoliooptimizer.io/1.0.9/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/portfoliooptimizer.io/1.0.9/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
