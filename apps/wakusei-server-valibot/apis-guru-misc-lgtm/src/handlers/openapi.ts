import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOpenapi = os
  .route({
    method: 'GET',
    path: '/openapi',
    tags: ['API root'],
    summary: 'API specification',
    description:
      'Get the specification of this API in [OpenAPI](https://github.com/OAI/OpenAPI-Specification) format. This endpoint does not require an access token. This makes it easier for you to use the specification with third-party tools.',
    successDescription: 'Success. Requested data returned.',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
