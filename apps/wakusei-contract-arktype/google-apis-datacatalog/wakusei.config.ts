import { defineConfig } from 'wakusei'

// Google Cloud Data Catalog API v1beta1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/datacatalog/v1beta1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/datacatalog/v1beta1/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
