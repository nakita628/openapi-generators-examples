import { defineConfig } from 'wakusei'

// HAProxy Data Plane API 3.4, official OpenAPI spec:
// https://github.com/haproxytech/dataplaneapi/blob/44dc08ceb2cf4d0ed6bb88fa0e3ead29618d970d/specification/build/dataplane_spec.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/haproxytech/dataplaneapi/master/specification/build/dataplane_spec.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
