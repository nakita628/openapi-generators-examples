import { defineConfig } from 'wakusei'

// NetBox API 2.8, official OpenAPI spec:
// https://api.apis.guru/v2/specs/netboxdemo.com/2.8/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/netboxdemo.com/2.8/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
