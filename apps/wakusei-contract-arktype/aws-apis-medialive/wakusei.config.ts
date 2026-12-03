import { defineConfig } from 'wakusei'

// AWS Elemental MediaLive 2017-10-14, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/medialive/2017-10-14/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/medialive/2017-10-14/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
