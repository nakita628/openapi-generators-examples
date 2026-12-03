import { defineConfig } from 'wakusei'

// AWS Cost and Usage Report Service 2017-01-06, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/cur/2017-01-06/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/cur/2017-01-06/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
