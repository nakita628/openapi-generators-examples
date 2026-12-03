import { defineConfig } from 'wakusei'

export default defineConfig({
  // API for the COVID-19 Tracking QR Code Signin Server. 1.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/c19qrserver.local/1.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/c19qrserver.local/1.1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
