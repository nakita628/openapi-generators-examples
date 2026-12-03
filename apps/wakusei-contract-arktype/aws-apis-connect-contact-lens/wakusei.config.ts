import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Connect Contact Lens 2020-08-21, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/connect-contact-lens/2020-08-21/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/connect-contact-lens/2020-08-21/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
