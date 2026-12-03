import { defineConfig } from 'wakusei'

// reverb 3.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/reverb.com/3.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/reverb.com/3.0/openapi.yaml', output: '.', mode: 'server', schema: 'valibot' })
