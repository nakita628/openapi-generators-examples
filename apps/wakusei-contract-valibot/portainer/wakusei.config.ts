import { defineConfig } from 'wakusei'

// PortainerCE API 2.45.4, official OpenAPI spec:
// https://raw.githubusercontent.com/portainer/portainer/release/2.45/api/docs/openapi.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/portainer/portainer/release/2.45/api/docs/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
