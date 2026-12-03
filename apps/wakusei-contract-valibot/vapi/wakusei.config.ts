import { defineConfig } from 'wakusei'

export default defineConfig({
  // Vapi API 1.0, official OpenAPI spec:
  // https://api.vapi.ai/api-json
  input: 'https://api.vapi.ai/api-json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
