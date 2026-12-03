import { defineConfig } from 'wakusei'

// REST API Version 2 2.9.235, official OpenAPI spec:
// https://api.apis.guru/v2/specs/circuitsandbox.net/2.9.235/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/circuitsandbox.net/2.9.235/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
