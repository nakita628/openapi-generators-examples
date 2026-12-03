import { defineConfig } from 'wakusei'

// Subscription (v1 - deprecated) 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/vtex.local/Recurrence-(v1-/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/vtex.local/Recurrence-(v1-/1.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
