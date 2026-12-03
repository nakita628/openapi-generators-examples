import { defineConfig } from 'wakusei'

export default defineConfig({
  // LanceDB REST API 1.0.0, official OpenAPI spec:
  // https://github.com/lancedb/lancedb/blob/9b3398e31b6b1a64a4db527a6d286baba2f09d65/docs/openapi.yml
  input: 'https://raw.githubusercontent.com/lancedb/lancedb/main/docs/openapi.yml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
