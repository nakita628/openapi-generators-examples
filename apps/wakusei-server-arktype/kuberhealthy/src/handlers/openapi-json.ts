import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOpenapiJson = os
  .route({
    method: 'GET',
    path: '/openapi.json',
    summary: 'Get OpenAPI specification',
    successDescription: 'OpenAPI specification in JSON',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
