import { defineConfig } from 'wakusei'

// Amazon Lookout for Vision 2020-11-20, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/lookoutvision/2020-11-20/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/lookoutvision/2020-11-20/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
