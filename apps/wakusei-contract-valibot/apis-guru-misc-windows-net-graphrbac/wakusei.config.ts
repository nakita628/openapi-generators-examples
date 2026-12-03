import { defineConfig } from 'wakusei'

// GraphRbacManagementClient 1.6, official OpenAPI spec:
// https://api.apis.guru/v2/specs/windows.net/graphrbac/1.6/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/windows.net/graphrbac/1.6/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
