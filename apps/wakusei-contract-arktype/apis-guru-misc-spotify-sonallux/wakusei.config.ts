import { defineConfig } from 'wakusei'

export default defineConfig({
  // Spotify Web API with fixes and improvements from sonallux 2023.2.27, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/spotify.com/sonallux/2023.2.27/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/spotify.com/sonallux/2023.2.27/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
