import { defineConfig } from 'wakusei'

// Tailscale API v2, official OpenAPI spec:
// https://api.tailscale.com/api/v2?outputOpenapiSchema=true
export default defineConfig({ input: 'https://api.tailscale.com/api/v2?outputOpenapiSchema=true', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
