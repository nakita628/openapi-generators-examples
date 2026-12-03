import { defineConfig } from 'wakusei'

export default defineConfig({
  // D&D 5e API 0.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/dnd5eapi.co/0.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/dnd5eapi.co/0.1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
