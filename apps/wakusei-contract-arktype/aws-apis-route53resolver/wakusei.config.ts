import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Route 53 Resolver 2018-04-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/route53resolver/2018-04-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/route53resolver/2018-04-01/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
