import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOpenapiType = os
  .route({
    method: 'GET',
    path: '/openapi.{type}',
    tags: ['all'],
    summary: 'Get the swagger for this API as {type}',
    description: 'Get the swagger for this API as {type}. Type can be either "yml" or "json".',
    successDescription: 'This API swagger documentation in {type} format.',
  })
  .input(type({ type: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
