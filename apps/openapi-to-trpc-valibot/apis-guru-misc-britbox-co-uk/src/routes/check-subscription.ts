import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SubscriptionDetailsSchema } from '../components'

const t = initTRPC.create()

export const checkSubscriptionRouter = t.router({
  getCheckSubscriptionId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SubscriptionDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
