import { defineConfig } from 'wakusei'

// sharing 0.0.1, official OpenAPI spec:
// https://github.com/nextcloud/server/blob/8f0475f13a7cedd436314d93374b0b32a34de753/apps/sharing/openapi.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/nextcloud/server/master/apps/sharing/openapi.json', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
