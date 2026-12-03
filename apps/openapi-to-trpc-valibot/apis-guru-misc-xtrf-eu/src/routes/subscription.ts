import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SubscriptionDTOSchema } from '../components'

const t = initTRPC.create()

export const subscriptionRouter = t.router({
  getSubscription: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSubscription: t.procedure
    .input(SubscriptionDTOSchema)
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionSupports: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSubscriptionSubscriptionId: t.procedure
    .input(v.object({ subscriptionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
