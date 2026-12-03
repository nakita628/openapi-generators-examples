import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon AppStream 2016-12-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/appstream/2016-12-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/appstream/2016-12-01/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
