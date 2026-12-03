import { defineConfig } from 'wakusei'

export default defineConfig({
  // Neon API v2, official OpenAPI spec:
  // https://github.com/neondatabase/neon-api-python/blob/07bbe9a208a9b998757c4bd3b797df94b0dcb56f/v2.json
  input: 'https://raw.githubusercontent.com/neondatabase/neon-api-python/main/v2.json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
