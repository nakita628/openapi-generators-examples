import { defineConfig } from 'wakusei'

// Activepieces Documentation 0.0.0, official OpenAPI spec:
// https://github.com/activepieces/activepieces/blob/255b9cda6eda9ab1cc30936c1328f43978eecebd/docs/openapi.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/activepieces/activepieces/main/docs/openapi.json', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
