import { defineConfig } from 'wakusei'

// NeoWs - (Near Earth Object Web Service) 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/neowsapp.com/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/neowsapp.com/1.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
