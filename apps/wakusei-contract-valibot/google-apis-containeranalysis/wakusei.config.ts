import { defineConfig } from 'wakusei'

// Container Analysis API v1beta1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/containeranalysis/v1beta1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/containeranalysis/v1beta1/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
