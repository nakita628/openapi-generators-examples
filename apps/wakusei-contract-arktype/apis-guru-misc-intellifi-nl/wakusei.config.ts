import { defineConfig } from 'wakusei'

// Brain Web API 2.23.2+0.gfbc3926.dirty, official OpenAPI spec:
// https://api.apis.guru/v2/specs/intellifi.nl/2.23.2+0.gfbc3926.dirty/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/intellifi.nl/2.23.2+0.gfbc3926.dirty/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
