import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOpenapiJson = os
  .route({
    method: 'GET',
    path: '/openapi.json',
    tags: ['System'],
    summary: 'OpenAPI Specification',
    description:
      'Returns the resolved OpenAPI 3.1 spec as a single JSON document.\nUseful for generating client SDKs or feeding to documentation tools.\n',
    successDescription: 'OpenAPI specification',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
