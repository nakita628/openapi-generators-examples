import { defineConfig } from 'wakusei'

// Discovery API v2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/ticketmaster.com/discovery/v2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/ticketmaster.com/discovery/v2/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
