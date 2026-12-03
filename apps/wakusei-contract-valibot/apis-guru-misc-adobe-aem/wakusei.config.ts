import { defineConfig } from 'wakusei'

// Adobe Experience Manager (AEM) API 3.7.1-pre.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/adobe.com/aem/3.7.1-pre.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/adobe.com/aem/3.7.1-pre.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
