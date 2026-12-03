import { defineConfig } from 'wakusei'

// Getty Images 3, official OpenAPI spec:
// https://api.apis.guru/v2/specs/gettyimages.com/3/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/gettyimages.com/3/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
