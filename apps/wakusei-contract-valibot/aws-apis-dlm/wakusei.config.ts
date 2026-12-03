import { defineConfig } from 'wakusei'

// Amazon Data Lifecycle Manager 2018-01-12, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/dlm/2018-01-12/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/dlm/2018-01-12/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
