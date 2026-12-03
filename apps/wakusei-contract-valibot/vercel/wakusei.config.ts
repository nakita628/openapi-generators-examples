import { defineConfig } from 'wakusei'

// Vercel API 0.0.1, official OpenAPI spec:
// https://openapi.vercel.sh/
export default defineConfig({ input: 'https://openapi.vercel.sh/', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
