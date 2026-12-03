import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOpenapiType = os
  .route({
    method: 'GET',
    path: '/openapi.{type}',
    tags: ['all'],
    summary: 'Get the swagger for this API as {type}',
    description: 'Get the swagger for this API as {type}. Type can be either "yml" or "json".',
    successDescription: 'This API swagger documentation in {type} format.',
  })
  .input(v.object({ type: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
