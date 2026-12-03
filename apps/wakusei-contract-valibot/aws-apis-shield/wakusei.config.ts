import { defineConfig } from 'wakusei'

// AWS Shield 2016-06-02, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/shield/2016-06-02/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/shield/2016-06-02/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
