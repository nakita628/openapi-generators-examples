import { defineConfig } from 'wakusei'

// 0.1.0, official OpenAPI spec:
// https://github.com/blakeblackshear/frigate/blob/31038a9e14a61821420934ca8615c4f037bad21c/docs/static/frigate-api.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/blakeblackshear/frigate/dev/docs/static/frigate-api.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
