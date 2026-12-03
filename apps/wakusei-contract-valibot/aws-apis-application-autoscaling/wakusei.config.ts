import { defineConfig } from 'wakusei'

export default defineConfig({
  // Application Auto Scaling 2016-02-06, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/application-autoscaling/2016-02-06/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/application-autoscaling/2016-02-06/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
