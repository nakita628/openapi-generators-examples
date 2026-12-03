import { defineConfig } from 'wakusei'

// AWS OpsWorks 2013-02-18, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/opsworks/2013-02-18/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/opsworks/2013-02-18/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
