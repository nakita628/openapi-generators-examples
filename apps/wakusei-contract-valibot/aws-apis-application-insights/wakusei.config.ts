import { defineConfig } from 'wakusei'

// Amazon CloudWatch Application Insights 2018-11-25, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/application-insights/2018-11-25/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/application-insights/2018-11-25/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
