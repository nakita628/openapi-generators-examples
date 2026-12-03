import { defineConfig } from 'wakusei'

// Health Repository Provider Specifications for HIP 0.5, official OpenAPI spec:
// https://api.apis.guru/v2/specs/ndhm.gov.in/ndhm-hip/0.5/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/ndhm.gov.in/ndhm-hip/0.5/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
