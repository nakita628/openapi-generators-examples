import { defineConfig } from 'wakusei'

// ticketmaster publish api v2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/ticketmaster.com/publish/v2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/ticketmaster.com/publish/v2/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
