import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Import/Export Snowball 2016-06-30, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/snowball/2016-06-30/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/snowball/2016-06-30/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
