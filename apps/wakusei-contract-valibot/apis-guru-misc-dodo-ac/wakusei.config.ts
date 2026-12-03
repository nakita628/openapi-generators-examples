import { defineConfig } from 'wakusei'

// Nookipedia 1.5.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/dodo.ac/1.5.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/dodo.ac/1.5.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
