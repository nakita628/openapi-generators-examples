import { initTRPC, TRPCError } from '@trpc/server'
import {
  ModifyEventSubscriptionMessageSchema,
  ModifyEventSubscriptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101ModifyEventSubscriptionRouter = t.router({
  postXAmzTargetAmazonDMSv20160101ModifyEventSubscription: t.procedure
    .input(ModifyEventSubscriptionMessageSchema)
    .output(ModifyEventSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
