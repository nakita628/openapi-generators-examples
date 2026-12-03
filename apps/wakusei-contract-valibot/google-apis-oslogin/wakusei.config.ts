import { defineConfig } from 'wakusei'

// Cloud OS Login API v1beta, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/oslogin/v1beta/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/oslogin/v1beta/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
