import { defineConfig } from 'wakusei'

// World Time API 20210108, official OpenAPI spec:
// https://api.apis.guru/v2/specs/worldtimeapi.org/20210108/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/worldtimeapi.org/20210108/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
