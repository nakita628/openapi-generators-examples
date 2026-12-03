import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Backup 2018-11-15, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/backup/2018-11-15/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/backup/2018-11-15/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
