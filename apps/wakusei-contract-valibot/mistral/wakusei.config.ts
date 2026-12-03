import { defineConfig } from 'wakusei'

export default defineConfig({
  // Mistral AI API 1.0.0, official OpenAPI spec:
  // https://docs.mistral.ai/openapi.yaml
  input: 'https://docs.mistral.ai/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
