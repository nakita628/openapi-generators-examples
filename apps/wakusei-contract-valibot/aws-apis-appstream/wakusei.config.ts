import { defineConfig } from 'wakusei'

// Amazon AppStream 2016-12-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/appstream/2016-12-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/appstream/2016-12-01/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
