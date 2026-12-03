import { defineConfig } from 'wakusei'

// smart-me v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/smart-me.com/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/smart-me.com/v1/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
