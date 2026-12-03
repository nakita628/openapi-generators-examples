import { os } from '@orpc/server'
import * as v from 'valibot'

export const getRequestJobId = os
  .route({
    method: 'GET',
    path: '/request/{jobId}',
    tags: ['request'],
    summary: 'GET /request/{jobId}',
    description: 'Get parse request state',
    successDescription: 'Success',
  })
  .input(v.object({ jobId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRequestMatchId = os
  .route({
    method: 'POST',
    path: '/request/{match_id}',
    tags: ['request'],
    summary: 'POST /request/{match_id}',
    description:
      'Submit a new parse request. This call counts as 10 calls for rate limit (but not billing) purposes.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      match_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
