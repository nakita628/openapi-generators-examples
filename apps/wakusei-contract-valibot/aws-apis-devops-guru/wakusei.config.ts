import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon DevOps Guru 2020-12-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/devops-guru/2020-12-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/devops-guru/2020-12-01/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
