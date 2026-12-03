import { defineConfig } from 'wakusei'

export default defineConfig({
  // Supabase API (v1) 1.0.0, official OpenAPI spec:
  // https://api.supabase.com/api/v1-json
  input: 'https://api.supabase.com/api/v1-json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
