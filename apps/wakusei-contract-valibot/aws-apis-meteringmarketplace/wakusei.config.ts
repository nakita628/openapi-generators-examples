import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWSMarketplace Metering 2016-01-14, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/meteringmarketplace/2016-01-14/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/meteringmarketplace/2016-01-14/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
