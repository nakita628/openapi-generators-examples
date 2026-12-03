import { defineConfig } from 'wakusei'

// OSF APIv2 Documentation 2.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/osf.io/2.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/osf.io/2.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
