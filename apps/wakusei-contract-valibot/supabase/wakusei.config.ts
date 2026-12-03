import { defineConfig } from 'wakusei'

// Supabase API (v1) 1.0.0, official OpenAPI spec:
// https://api.supabase.com/api/v1-json
export default defineConfig({ input: 'https://api.supabase.com/api/v1-json', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
