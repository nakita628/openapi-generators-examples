import { defineConfig } from 'wakusei'

// Mailscript 0.4.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/mailscript.com/0.4.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/mailscript.com/0.4.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
