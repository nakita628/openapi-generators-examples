import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteEventSubscriptionMessageSchema,
  DeleteEventSubscriptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DeleteEventSubscriptionRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DeleteEventSubscription: t.procedure
    .input(DeleteEventSubscriptionMessageSchema)
    .output(DeleteEventSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
