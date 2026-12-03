import { defineConfig } from 'wakusei'

export default defineConfig({
  // Adobe Experience Manager (AEM) API 3.7.1-pre.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/adobe.com/aem/3.7.1-pre.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/adobe.com/aem/3.7.1-pre.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
