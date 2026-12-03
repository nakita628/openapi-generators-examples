import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RateLimitsResponseSchema } from '../components'

const t = initTRPC.create()

export const rateLimitRouter = t.router({
  getRateLimit: t.procedure
    .input(
      z.object({ api_context: z.string().exactOptional(), api_name: z.string().exactOptional() }),
    )
    .output(RateLimitsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
