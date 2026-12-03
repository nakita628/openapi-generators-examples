import { defineConfig } from 'wakusei'

export default defineConfig({
  // Radarr 3.0.0, official OpenAPI spec:
  // https://github.com/Radarr/Radarr/blob/d20831d75aa22254b2b56575b8655c1e2c74aa7b/src/Radarr.Api.V3/openapi.json
  input: 'https://raw.githubusercontent.com/Radarr/Radarr/develop/src/Radarr.Api.V3/openapi.json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
