import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOpenapiJson = os
  .route({
    method: 'GET',
    path: '/openapi.json',
    tags: ['System'],
    summary: 'Get OpenAPI specification',
    successDescription: 'OpenAPI 3.0 specification in JSON format',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
