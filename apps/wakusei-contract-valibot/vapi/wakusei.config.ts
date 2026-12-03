import { defineConfig } from 'wakusei'

// Vapi API 1.0, official OpenAPI spec:
// https://api.vapi.ai/api-json
export default defineConfig({ input: 'https://api.vapi.ai/api-json', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
