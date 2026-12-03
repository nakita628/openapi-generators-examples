import { defineConfig } from 'wakusei'

export default defineConfig({
  // Netlify's API documentation 2.63.1, official OpenAPI spec:
  // https://open-api.netlify.com/openapi.json
  input: 'https://open-api.netlify.com/openapi.json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
