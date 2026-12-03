import { defineConfig } from 'wakusei'

export default defineConfig({
  // PandaScore REST API for All Videogames 2.23.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/pandascore.co/2.23.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/pandascore.co/2.23.1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
