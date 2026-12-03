import { defineConfig } from 'wakusei'

// Cloud Storage for Firebase API v1beta, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/firebasestorage/v1beta/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/firebasestorage/v1beta/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
