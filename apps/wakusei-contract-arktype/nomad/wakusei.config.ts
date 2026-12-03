import { defineConfig } from 'wakusei'

// Nomad 1.1.4, official OpenAPI spec:
// https://github.com/hashicorp/nomad-openapi/blob/91c4cd105ec4a5347c633633361249fb63de6391/v1/openapi.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/hashicorp/nomad-openapi/main/v1/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
