import { defineConfig } from 'wakusei'

export default defineConfig({
  // Mastodon API Specification (https://github.com/mastodon/mastodon) 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/mastodon.local/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/mastodon.local/1.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
