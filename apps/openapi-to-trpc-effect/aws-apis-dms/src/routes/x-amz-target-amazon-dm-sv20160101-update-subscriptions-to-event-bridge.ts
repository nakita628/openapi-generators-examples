import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateSubscriptionsToEventBridgeMessageSchema,
  UpdateSubscriptionsToEventBridgeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101UpdateSubscriptionsToEventBridgeRouter = t.router({
  postXAmzTargetAmazonDMSv20160101UpdateSubscriptionsToEventBridge: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSubscriptionsToEventBridgeMessageSchema))
    .output(Schema.toStandardSchemaV1(UpdateSubscriptionsToEventBridgeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
