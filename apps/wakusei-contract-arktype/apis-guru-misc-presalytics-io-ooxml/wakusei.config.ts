import { defineConfig } from 'wakusei'

export default defineConfig({
  // OOXML Automation 0.1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/presalytics.io/ooxml/0.1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/presalytics.io/ooxml/0.1.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
