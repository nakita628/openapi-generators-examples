import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SubscriptionResponseSchema } from '../components'

const t = initTRPC.create()

export const subscriptionRouter = t.router({
  getSubscription: t.procedure
    .input(v.partial(v.object({ limit: v.string(), continuation_token: v.string() })))
    .output(SubscriptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
