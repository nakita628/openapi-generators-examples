import { defineConfig } from 'wakusei'

// Amazon HealthLake 2017-07-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/healthlake/2017-07-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/healthlake/2017-07-01/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
