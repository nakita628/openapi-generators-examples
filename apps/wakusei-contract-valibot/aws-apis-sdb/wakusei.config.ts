import { defineConfig } from 'wakusei'

// Amazon SimpleDB 2009-04-15, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/sdb/2009-04-15/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/sdb/2009-04-15/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
