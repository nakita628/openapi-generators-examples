import { os } from '@orpc/server'
import * as v from 'valibot'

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
  .output(v.pipe(v.object({}), v.description('OpenAPI 3.0 document.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
