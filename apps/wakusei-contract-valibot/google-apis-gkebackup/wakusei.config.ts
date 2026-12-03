import { defineConfig } from 'wakusei'

export default defineConfig({
  // Backup for GKE API v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/gkebackup/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/gkebackup/v1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
