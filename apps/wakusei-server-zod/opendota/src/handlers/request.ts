import { os } from '@orpc/server'
import * as z from 'zod'

export const getRequestJobId = os
  .route({
    method: 'GET',
    path: '/request/{jobId}',
    tags: ['request'],
    summary: 'GET /request/{jobId}',
    description: 'Get parse request state',
    successDescription: 'Success',
  })
  .input(z.object({ jobId: z.string() }))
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
    z.object({
      match_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
