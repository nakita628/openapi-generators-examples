import { defineConfig } from 'wakusei'

// Open Targets Platform REST API 19.02.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/opentargets.io/19.02.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/opentargets.io/19.02.1/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
