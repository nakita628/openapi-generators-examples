import { defineConfig } from 'wakusei'

// Jellyfin API 12.4.0, official OpenAPI spec:
// https://api.jellyfin.org/openapi/jellyfin-openapi-stable.json
export default defineConfig({ input: 'https://api.jellyfin.org/openapi/jellyfin-openapi-stable.json', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
