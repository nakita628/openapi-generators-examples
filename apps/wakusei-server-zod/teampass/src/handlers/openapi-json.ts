import { os } from '@orpc/server'
import * as z from 'zod'

export const getOpenapiJson = os
  .route({
    method: 'GET',
    path: '/openapi.json',
    summary: 'This OpenAPI 3.1 contract',
    successDescription: 'The OpenAPI document',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
