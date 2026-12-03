import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateSubscriptionRequestSchema, CreateSubscriptionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616CreateSubscriptionRouter = t.router({
  postXAmzTargetAWSShield20160616CreateSubscription: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSubscriptionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateSubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
