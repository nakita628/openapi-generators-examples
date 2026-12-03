import { defineConfig } from 'wakusei'

// Hub API Endpoints 0.0.1, official OpenAPI spec:
// https://huggingface.co/.well-known/openapi.json
export default defineConfig({ input: 'https://huggingface.co/.well-known/openapi.json', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
