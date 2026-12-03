import { defineConfig } from 'wakusei'

export default defineConfig({
  // M-Bus HTTPD API 0.3.5, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/mbus.local/0.3.5/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/mbus.local/0.3.5/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
