import { defineConfig } from 'wakusei'

// Facial Recognition Reverse Image Face Search API v1.02, official OpenAPI spec:
// https://api.apis.guru/v2/specs/facecheck.id/v1.02/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/facecheck.id/v1.02/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
