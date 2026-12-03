import { defineConfig } from 'wakusei'

// Amazon Elasticsearch Service 2015-01-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/es/2015-01-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/es/2015-01-01/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
