import { defineConfig } from 'wakusei'

// DaniWeb Connect API 4, official OpenAPI spec:
// https://api.apis.guru/v2/specs/daniweb.com/4/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/daniweb.com/4/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
