import { defineConfig } from 'wakusei'

// Mistral AI API 1.0.0, official OpenAPI spec:
// https://docs.mistral.ai/openapi.yaml
export default defineConfig({ input: 'https://docs.mistral.ai/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
