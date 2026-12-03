import { defineConfig } from 'wakusei'

export default defineConfig({
  // OpenDota API 31.1.1, official OpenAPI spec:
  // https://api.opendota.com/api
  input: 'https://api.opendota.com/api',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
