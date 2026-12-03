import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateSubscriptionsToEventBridgeMessageSchema,
  UpdateSubscriptionsToEventBridgeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101UpdateSubscriptionsToEventBridgeRouter = t.router({
  postXAmzTargetAmazonDMSv20160101UpdateSubscriptionsToEventBridge: t.procedure
    .input(UpdateSubscriptionsToEventBridgeMessageSchema)
    .output(UpdateSubscriptionsToEventBridgeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
