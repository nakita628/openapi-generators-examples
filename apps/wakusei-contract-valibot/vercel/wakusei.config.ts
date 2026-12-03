import { defineConfig } from 'wakusei'

export default defineConfig({
  // Vercel API 0.0.1, official OpenAPI spec:
  // https://openapi.vercel.sh/
  input: 'https://openapi.vercel.sh/',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
