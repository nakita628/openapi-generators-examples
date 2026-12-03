import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon EMR 2009-03-31, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/elasticmapreduce/2009-03-31/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/elasticmapreduce/2009-03-31/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
