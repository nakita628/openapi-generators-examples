import { os } from '@orpc/server'

export const getOpenapiYaml = os
  .route({
    method: 'GET',
    path: '/openapi.yaml',
    tags: ['server'],
    summary: 'Get the OpenAPI document (YAML)',
    description:
      'The bundled OpenAPI document of the running server version. Supports ETag revalidation.',
    successDescription: 'The OpenAPI document.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
