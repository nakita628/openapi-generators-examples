import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOpenapiJson = os
  .route({
    method: 'GET',
    path: '/openapi.json',
    summary: 'Get OpenAPI specification',
    successDescription: 'OpenAPI specification in JSON',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
