import { defineConfig } from 'wakusei'

// Amazon Simple Workflow Service 2012-01-25, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/swf/2012-01-25/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/swf/2012-01-25/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
