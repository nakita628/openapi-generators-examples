import { defineConfig } from 'wakusei'

// ApiDapp 2019-02-14T16:47:01Z, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apidapp.com/2019-02-14T164701Z/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apidapp.com/2019-02-14T164701Z/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
