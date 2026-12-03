import { defineConfig } from 'wakusei'

// Amazon Glacier 2012-06-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/glacier/2012-06-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/glacier/2012-06-01/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
