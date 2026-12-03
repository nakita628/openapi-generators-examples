import { defineConfig } from 'wakusei'

// Policy Simulator API v1beta, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/policysimulator/v1beta/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/policysimulator/v1beta/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
