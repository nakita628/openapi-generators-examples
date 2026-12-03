import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS EC2 Instance Connect 2018-04-02, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/ec2-instance-connect/2018-04-02/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/ec2-instance-connect/2018-04-02/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
