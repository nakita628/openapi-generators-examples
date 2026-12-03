import { defineConfig } from 'wakusei'

// Tag Manager API v2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/tagmanager/v2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/tagmanager/v2/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
