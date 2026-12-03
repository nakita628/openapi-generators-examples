import { defineConfig } from 'wakusei'

export default defineConfig({
  // files 0.0.1, official OpenAPI spec:
  // https://github.com/nextcloud/server/blob/8f0475f13a7cedd436314d93374b0b32a34de753/apps/files/openapi.json
  input: 'https://raw.githubusercontent.com/nextcloud/server/master/apps/files/openapi.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
