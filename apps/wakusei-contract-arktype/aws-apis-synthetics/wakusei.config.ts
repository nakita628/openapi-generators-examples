import { defineConfig } from 'wakusei'

// Synthetics 2017-10-11, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/synthetics/2017-10-11/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/synthetics/2017-10-11/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
