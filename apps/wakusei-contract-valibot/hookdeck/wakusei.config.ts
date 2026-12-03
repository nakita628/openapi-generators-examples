import { defineConfig } from 'wakusei'

export default defineConfig({
  // Hookdeck Admin REST API 1.0.0, official OpenAPI spec:
  // https://github.com/hookdeck/hookdeck-api-schema/blob/b1daf8b8f817f4e5d5f416e6ffb99e5a5caeee73/openapi.json
  input: 'https://raw.githubusercontent.com/hookdeck/hookdeck-api-schema/main/openapi.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
