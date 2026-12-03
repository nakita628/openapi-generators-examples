import { defineConfig } from 'wakusei'

export default defineConfig({
  // MineSkin API 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/mineskin.org/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/mineskin.org/1.0.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
