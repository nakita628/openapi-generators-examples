import { defineConfig } from 'wakusei'

// Amazon AppConfig 2019-10-09, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/appconfig/2019-10-09/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/appconfig/2019-10-09/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
