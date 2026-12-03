import { defineConfig } from 'wakusei'

// AWS Glue DataBrew 2017-07-25, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/databrew/2017-07-25/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/databrew/2017-07-25/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
