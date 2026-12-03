import { defineConfig } from 'wakusei'

export default defineConfig({
  // Getty Images 3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/gettyimages.com/3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/gettyimages.com/3/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
