import { defineConfig } from 'wakusei'

export default defineConfig({
  // Swagger2OpenAPI Converter 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/mermade.org.uk/openapi-converter/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/mermade.org.uk/openapi-converter/1.0.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
