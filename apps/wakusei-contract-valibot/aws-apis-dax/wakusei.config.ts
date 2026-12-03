import { defineConfig } from 'wakusei'

// Amazon DynamoDB Accelerator (DAX) 2017-04-19, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/dax/2017-04-19/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/dax/2017-04-19/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
