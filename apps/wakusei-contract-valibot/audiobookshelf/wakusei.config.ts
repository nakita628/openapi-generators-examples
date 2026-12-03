import { defineConfig } from 'wakusei'

export default defineConfig({
  // Audiobookshelf API 0.1.0, official OpenAPI spec:
  // https://github.com/advplyr/audiobookshelf/blob/69fa8d08d402f74ede43e1df5a48667a715b1371/docs/openapi.json
  input: 'https://raw.githubusercontent.com/advplyr/audiobookshelf/master/docs/openapi.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
