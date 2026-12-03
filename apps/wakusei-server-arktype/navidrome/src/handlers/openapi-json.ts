import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOpenapiJson = os
  .route({
    method: 'GET',
    path: '/openapi.json',
    tags: ['server'],
    summary: 'Get the OpenAPI document (JSON)',
    description:
      'The bundled OpenAPI document of the running server version. Supports ETag revalidation.',
    successDescription: 'The OpenAPI document.',
  })
  .output(type({}).describe('OpenAPI 3.0 document.'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
