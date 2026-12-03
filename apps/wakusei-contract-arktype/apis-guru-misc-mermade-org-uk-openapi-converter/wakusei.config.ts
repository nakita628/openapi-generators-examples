import { defineConfig } from 'wakusei'

// Swagger2OpenAPI Converter 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/mermade.org.uk/openapi-converter/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/mermade.org.uk/openapi-converter/1.0.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
