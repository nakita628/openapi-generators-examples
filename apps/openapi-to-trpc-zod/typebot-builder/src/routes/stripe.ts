import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const stripeRouter = t.router({
  postStripeWebhook: t.procedure
    .input(z.string())
    .output(z.object({ message: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
