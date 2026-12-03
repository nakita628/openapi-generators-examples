import { defineConfig } from 'wakusei'

export default defineConfig({
  // Labs64 NetLicensing RESTful API Test Center 2.x, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/netlicensing.io/2.x/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/netlicensing.io/2.x/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
