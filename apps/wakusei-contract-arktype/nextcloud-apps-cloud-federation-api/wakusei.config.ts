import { defineConfig } from 'wakusei'

export default defineConfig({
  // cloud_federation_api 0.0.1, official OpenAPI spec:
  // https://github.com/nextcloud/server/blob/576765a4f77327b497a8af5203abd256deaa33b9/apps/cloud_federation_api/openapi.json
  input: 'https://raw.githubusercontent.com/nextcloud/server/master/apps/cloud_federation_api/openapi.json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
