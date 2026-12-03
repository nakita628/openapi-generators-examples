import { defineConfig } from 'wakusei'

// AWS Import/Export 2010-06-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/importexport/2010-06-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/importexport/2010-06-01/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
