import { defineConfig } from 'wakusei'

// AWS MediaTailor 2018-04-23, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/mediatailor/2018-04-23/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/mediatailor/2018-04-23/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
