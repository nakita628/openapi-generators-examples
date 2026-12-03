import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Elemental MediaStore Data Plane 2017-09-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/mediastore-data/2017-09-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/mediastore-data/2017-09-01/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
