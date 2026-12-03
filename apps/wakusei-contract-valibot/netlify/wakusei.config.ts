import { defineConfig } from 'wakusei'

// Netlify's API documentation 2.63.1, official OpenAPI spec:
// https://open-api.netlify.com/openapi.json
export default defineConfig({ input: 'https://open-api.netlify.com/openapi.json', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
