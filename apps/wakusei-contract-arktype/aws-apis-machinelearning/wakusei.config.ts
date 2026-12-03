import { defineConfig } from 'wakusei'

// Amazon Machine Learning 2014-12-12, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/machinelearning/2014-12-12/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/machinelearning/2014-12-12/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
