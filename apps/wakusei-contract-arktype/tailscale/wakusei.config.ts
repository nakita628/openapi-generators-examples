import { defineConfig } from 'wakusei'

export default defineConfig({
  // Tailscale API v2, official OpenAPI spec:
  // https://api.tailscale.com/api/v2?outputOpenapiSchema=true
  input: 'https://api.tailscale.com/api/v2?outputOpenapiSchema=true',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
