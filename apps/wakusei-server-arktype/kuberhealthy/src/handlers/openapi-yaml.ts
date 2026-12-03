import { os } from '@orpc/server'

export const getOpenapiYaml = os
  .route({
    method: 'GET',
    path: '/openapi.yaml',
    summary: 'Get OpenAPI specification',
    successDescription: 'OpenAPI specification in YAML',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
