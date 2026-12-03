import { defineConfig } from 'wakusei'

export default defineConfig({
  // Hub API Endpoints 0.0.1, official OpenAPI spec:
  // https://huggingface.co/.well-known/openapi.json
  input: 'https://huggingface.co/.well-known/openapi.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
