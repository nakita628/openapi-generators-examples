import { defineConfig } from 'wakusei'

export default defineConfig({
  // Managed Service for Microsoft Active Directory API v1alpha1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/managedidentities/v1alpha1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/managedidentities/v1alpha1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
