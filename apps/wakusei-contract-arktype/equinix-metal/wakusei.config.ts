import { defineConfig } from 'wakusei'

export default defineConfig({
  // Metal API 1.0.0, official OpenAPI spec:
  // https://github.com/equinix-labs/metal-go/blob/c497ae5e8a10e39ce251d7b446c7bdf983695af9/api/openapi.yaml
  input: 'https://raw.githubusercontent.com/equinix-labs/metal-go/v0.30.0/api/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
