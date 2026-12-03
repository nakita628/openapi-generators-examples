import { os } from '@orpc/server'
import * as z from 'zod'

export const getOpenapiJson = os
  .route({
    method: 'GET',
    path: '/openapi.json',
    summary: 'Get OpenAPI specification',
    successDescription: 'OpenAPI specification in JSON',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
