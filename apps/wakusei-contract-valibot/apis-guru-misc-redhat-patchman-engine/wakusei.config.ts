import { defineConfig } from 'wakusei'

export default defineConfig({
  // Patchman-engine API v1.15.3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/redhat.local/patchman-engine/v1.15.3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/redhat.local/patchman-engine/v1.15.3/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
