import { defineConfig } from 'wakusei'

// Amazon Forecast Query Service 2018-06-26, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/forecastquery/2018-06-26/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/forecastquery/2018-06-26/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
