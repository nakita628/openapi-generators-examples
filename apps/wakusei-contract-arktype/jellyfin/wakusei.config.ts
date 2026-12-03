import { defineConfig } from 'wakusei'

export default defineConfig({
  // Jellyfin API 12.4.0, official OpenAPI spec:
  // https://api.jellyfin.org/openapi/jellyfin-openapi-stable.json
  input: 'https://api.jellyfin.org/openapi/jellyfin-openapi-stable.json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
