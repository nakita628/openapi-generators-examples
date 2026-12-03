import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOpenapiVersionOpenapi = os
  .route({
    method: 'GET',
    path: '/openapi/{version}/_openapi',
    tags: ['OpenApi'],
    description: 'Get the OpenAPI spec for a specific API version',
    successDescription: 'The OpenAPI spec',
  })
  .input(v.object({ version: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
