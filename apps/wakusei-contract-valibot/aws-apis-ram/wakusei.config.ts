import { defineConfig } from 'wakusei'

// AWS Resource Access Manager 2018-01-04, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/ram/2018-01-04/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/ram/2018-01-04/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
