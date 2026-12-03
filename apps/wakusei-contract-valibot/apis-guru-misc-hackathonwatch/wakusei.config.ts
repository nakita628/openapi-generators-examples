import { defineConfig } from 'wakusei'

// HackathonWatch 0.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/hackathonwatch.com/0.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/hackathonwatch.com/0.1/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
