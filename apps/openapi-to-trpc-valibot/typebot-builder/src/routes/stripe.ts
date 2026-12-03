import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const stripeRouter = t.router({
  postStripeWebhook: t.procedure
    .input(v.string())
    .output(v.object({ message: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
