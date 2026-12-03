import { defineConfig } from 'wakusei'

export default defineConfig({
  // PayRun.IO 22.23.10.42, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/payrun.io/22.23.10.42/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/payrun.io/22.23.10.42/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
