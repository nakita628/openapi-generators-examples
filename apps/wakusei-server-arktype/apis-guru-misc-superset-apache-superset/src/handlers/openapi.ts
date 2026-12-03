import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOpenapiVersionOpenapi = os
  .route({
    method: 'GET',
    path: '/openapi/{version}/_openapi',
    tags: ['OpenApi'],
    description: 'Get the OpenAPI spec for a specific API version',
    successDescription: 'The OpenAPI spec',
  })
  .input(type({ version: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
