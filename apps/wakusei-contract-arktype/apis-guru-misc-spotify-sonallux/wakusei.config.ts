import { defineConfig } from 'wakusei'

// Spotify Web API with fixes and improvements from sonallux 2023.2.27, official OpenAPI spec:
// https://api.apis.guru/v2/specs/spotify.com/sonallux/2023.2.27/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/spotify.com/sonallux/2023.2.27/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
