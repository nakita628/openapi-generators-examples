import { defineConfig } from 'wakusei'

// APIs.guru 2.2.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apis.guru/2.2.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apis.guru/2.2.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
