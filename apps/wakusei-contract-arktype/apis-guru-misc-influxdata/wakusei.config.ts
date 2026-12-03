import { defineConfig } from 'wakusei'

// Influx OSS API Service 2.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/influxdata.com/2.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/influxdata.com/2.0.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
