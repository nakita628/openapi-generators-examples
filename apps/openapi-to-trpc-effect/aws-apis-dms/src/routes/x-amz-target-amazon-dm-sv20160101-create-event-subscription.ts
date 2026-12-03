import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateEventSubscriptionMessageSchema,
  CreateEventSubscriptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101CreateEventSubscriptionRouter = t.router({
  postXAmzTargetAmazonDMSv20160101CreateEventSubscription: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEventSubscriptionMessageSchema))
    .output(Schema.toStandardSchemaV1(CreateEventSubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
