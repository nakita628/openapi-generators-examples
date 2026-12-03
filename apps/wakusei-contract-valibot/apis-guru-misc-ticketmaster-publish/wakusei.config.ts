import { defineConfig } from 'wakusei'

export default defineConfig({
  // ticketmaster publish api v2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/ticketmaster.com/publish/v2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/ticketmaster.com/publish/v2/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
