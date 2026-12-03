import { defineConfig } from 'wakusei'

export default defineConfig({
  // Lichess.org API reference 2.0.183, official OpenAPI spec:
  // https://lichess.org/api/openapi.yaml
  input: 'https://lichess.org/api/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
