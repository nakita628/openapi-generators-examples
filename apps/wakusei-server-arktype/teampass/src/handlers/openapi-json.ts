import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOpenapiJson = os
  .route({
    method: 'GET',
    path: '/openapi.json',
    summary: 'This OpenAPI 3.1 contract',
    successDescription: 'The OpenAPI document',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
