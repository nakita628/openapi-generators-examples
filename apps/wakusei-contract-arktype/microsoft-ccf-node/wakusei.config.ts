import { defineConfig } from 'wakusei'

// CCF Public Node API 5.0.10, official OpenAPI spec:
// https://github.com/microsoft/CCF/blob/5c17f9e1561819870da54ee2681c968e77a1d753/doc/schemas/node_openapi.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/microsoft/CCF/main/doc/schemas/node_openapi.json', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
