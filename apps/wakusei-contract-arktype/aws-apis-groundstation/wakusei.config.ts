import { defineConfig } from 'wakusei'

// AWS Ground Station 2019-05-23, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/groundstation/2019-05-23/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/groundstation/2019-05-23/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
