import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SubscriptionDetailsSchema } from '../components'

const t = initTRPC.create()

export const checkSubscriptionRouter = t.router({
  getCheckSubscriptionId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SubscriptionDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
