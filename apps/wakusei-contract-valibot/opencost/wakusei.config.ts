import { defineConfig } from 'wakusei'

// OpenCost API 1.0.0, official OpenAPI spec:
// https://github.com/opencost/opencost/blob/daa5e9af821051b143cb4e7fe588df82be6877fe/docs/swagger.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/opencost/opencost/develop/docs/swagger.json', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
