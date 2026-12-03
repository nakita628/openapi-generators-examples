import { defineConfig } from 'wakusei'

// Amazon Fraud Detector 2019-11-15, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/frauddetector/2019-11-15/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/frauddetector/2019-11-15/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
