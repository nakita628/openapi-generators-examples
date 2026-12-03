import { defineConfig } from 'wakusei'

export default defineConfig({
  // AmazonApiGatewayManagementApi 2018-11-29, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/apigatewaymanagementapi/2018-11-29/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/apigatewaymanagementapi/2018-11-29/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
