import { defineConfig } from 'wakusei'

// Amazon Prometheus Service 2020-08-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/amp/2020-08-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/amp/2020-08-01/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
