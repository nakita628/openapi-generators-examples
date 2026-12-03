import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RateLimitsResponseSchema } from '../components'

const t = initTRPC.create()

export const userRateLimitRouter = t.router({
  getUserRateLimit: t.procedure
    .input(v.partial(v.object({ api_context: v.string(), api_name: v.string() })))
    .output(RateLimitsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
