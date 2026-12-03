import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon DocumentDB with MongoDB compatibility 2014-10-31, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/docdb/2014-10-31/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/docdb/2014-10-31/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
