import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteEventSubscriptionMessageSchema,
  DeleteEventSubscriptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DeleteEventSubscriptionRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DeleteEventSubscription: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteEventSubscriptionMessageSchema))
    .output(Schema.toStandardSchemaV1(DeleteEventSubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
