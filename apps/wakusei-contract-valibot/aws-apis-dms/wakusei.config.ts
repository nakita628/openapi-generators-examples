import { defineConfig } from 'wakusei'

// AWS Database Migration Service 2016-01-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/dms/2016-01-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/dms/2016-01-01/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
