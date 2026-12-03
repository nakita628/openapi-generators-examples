import { defineConfig } from 'wakusei'

// Firebase Realtime Database API v1beta, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/firebasedatabase/v1beta/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/firebasedatabase/v1beta/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
