import { os } from '@orpc/server'
import * as z from 'zod'

export const getOpenapiVersionOpenapi = os
  .route({
    method: 'GET',
    path: '/openapi/{version}/_openapi',
    tags: ['OpenApi'],
    description: 'Get the OpenAPI spec for a specific API version',
    successDescription: 'The OpenAPI spec',
  })
  .input(z.object({ version: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
