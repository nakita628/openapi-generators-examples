import { defineConfig } from 'wakusei'

// Qualtrics API 0.2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/qualtrics.com/0.2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/qualtrics.com/0.2/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
