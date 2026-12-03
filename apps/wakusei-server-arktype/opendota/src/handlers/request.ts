import { os } from '@orpc/server'
import { type } from 'arktype'

export const getRequestJobId = os
  .route({
    method: 'GET',
    path: '/request/{jobId}',
    tags: ['request'],
    summary: 'GET /request/{jobId}',
    description: 'Get parse request state',
    successDescription: 'Success',
  })
  .input(type({ jobId: type('string') }))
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
    type({
      match_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
