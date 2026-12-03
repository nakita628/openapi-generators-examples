import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SubscriptionResponseSchema } from '../components'

const t = initTRPC.create()

export const subscriptionRouter = t.router({
  getSubscription: t.procedure
    .input(
      z.object({
        limit: z.string().exactOptional(),
        continuation_token: z.string().exactOptional(),
      }),
    )
    .output(SubscriptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
