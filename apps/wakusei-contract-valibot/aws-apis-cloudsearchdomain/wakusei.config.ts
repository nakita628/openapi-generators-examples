import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon CloudSearch Domain 2013-01-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/cloudsearchdomain/2013-01-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/cloudsearchdomain/2013-01-01/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
