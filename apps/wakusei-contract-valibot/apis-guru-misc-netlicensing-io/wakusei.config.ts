import { defineConfig } from 'wakusei'

// Labs64 NetLicensing RESTful API Test Center 2.x, official OpenAPI spec:
// https://api.apis.guru/v2/specs/netlicensing.io/2.x/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/netlicensing.io/2.x/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
