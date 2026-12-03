import { defineConfig } from 'wakusei'

// Braket 2019-09-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/braket/2019-09-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/braket/2019-09-01/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
