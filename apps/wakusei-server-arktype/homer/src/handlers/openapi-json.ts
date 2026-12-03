import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOpenapiJson = os
  .route({
    method: 'GET',
    path: '/openapi.json',
    tags: ['System'],
    summary: 'Get OpenAPI specification',
    successDescription: 'OpenAPI 3.0 specification in JSON format',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
