import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOpenapiJson = os
  .route({
    method: 'GET',
    path: '/openapi.json',
    summary: 'This OpenAPI 3.1 contract',
    successDescription: 'The OpenAPI document',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
