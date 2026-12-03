import { defineConfig } from 'wakusei'

export default defineConfig({
  // Rocket Services 3.730.300-ref-1-39-0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/britbox.co.uk/3.730.300-ref-1-39-0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/britbox.co.uk/3.730.300-ref-1-39-0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
