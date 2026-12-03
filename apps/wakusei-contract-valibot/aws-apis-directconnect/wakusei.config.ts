import { defineConfig } from 'wakusei'

// AWS Direct Connect 2012-10-25, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/directconnect/2012-10-25/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/directconnect/2012-10-25/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
