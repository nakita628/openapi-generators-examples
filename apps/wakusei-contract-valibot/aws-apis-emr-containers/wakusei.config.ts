import { defineConfig } from 'wakusei'

// Amazon EMR Containers 2020-10-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/emr-containers/2020-10-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/emr-containers/2020-10-01/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
