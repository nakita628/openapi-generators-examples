import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ModifyEventSubscriptionMessageSchema,
  ModifyEventSubscriptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101ModifyEventSubscriptionRouter = t.router({
  postXAmzTargetAmazonDMSv20160101ModifyEventSubscription: t.procedure
    .input(Schema.toStandardSchemaV1(ModifyEventSubscriptionMessageSchema))
    .output(Schema.toStandardSchemaV1(ModifyEventSubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
