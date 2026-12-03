import { os } from '@orpc/server'
import * as v from 'valibot'

export const getHealthCheck = os
  .route({
    method: 'GET',
    path: '/health/check',
    tags: ['General services'],
    summary: '/health/check',
    description:
      'Health check\nUse this service to determine whether the Viator API is presently online and that your API key is valid. You should receive a response identical to the example shown. If you have not yet received an API key, please request one from your business development partner. If you have not yet signed up as a Viator merchant partner and would like to, please visit our [distribution partner website](https://www.viator.com/distribution-partners?mcid=58463#api-solutions)."\n',
    successDescription: 'Success',
  })
  .output(
    v.partial(
      v.object({
        allGood: v.pipe(
          v.nullable(v.boolean()),
          v.description('**indicator**: `true` signifies health'),
        ),
        capiOk: v.pipe(
          v.nullable(v.boolean()),
          v.description('**indicator**: `true` signifies health'),
        ),
        dbOk: v.pipe(
          v.nullable(v.boolean()),
          v.description('**indicator**: `true` signifies health'),
        ),
        memcachedOk: v.pipe(
          v.nullable(v.boolean()),
          v.description('**indicator**: `true` signifies health'),
        ),
        message: v.pipe(
          v.nullable(v.string()),
          v.description(
            '**natural-language description** of any issues regarding the health of the API',
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
