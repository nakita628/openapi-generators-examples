import { defineConfig } from 'wakusei'

// Drive Labels API v2beta, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/drivelabels/v2beta/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/drivelabels/v2beta/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
