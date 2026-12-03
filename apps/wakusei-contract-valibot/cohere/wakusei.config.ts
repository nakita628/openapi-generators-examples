import { defineConfig } from 'wakusei'

// API Reference 1.0, official OpenAPI spec:
// https://github.com/cohere-ai/cohere-developer-experience/blob/801927996b4dc2d00b4b7ac90115b7bc06bc026b/cohere-openapi.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/cohere-ai/cohere-developer-experience/main/cohere-openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
