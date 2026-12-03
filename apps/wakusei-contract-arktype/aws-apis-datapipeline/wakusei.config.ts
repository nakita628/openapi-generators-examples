import { defineConfig } from 'wakusei'

// AWS Data Pipeline 2012-10-29, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/datapipeline/2012-10-29/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/datapipeline/2012-10-29/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
