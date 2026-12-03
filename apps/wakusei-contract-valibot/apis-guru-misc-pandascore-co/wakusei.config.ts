import { defineConfig } from 'wakusei'

// PandaScore REST API for All Videogames 2.23.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/pandascore.co/2.23.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/pandascore.co/2.23.1/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
