import { defineConfig } from 'wakusei'

// Open AI Klarna product Api v0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/klarna.com/openai/v0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/klarna.com/openai/v0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
