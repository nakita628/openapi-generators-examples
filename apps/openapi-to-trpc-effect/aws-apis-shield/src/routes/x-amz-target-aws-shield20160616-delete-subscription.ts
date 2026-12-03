import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteSubscriptionRequestSchema, DeleteSubscriptionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DeleteSubscriptionRouter = t.router({
  postXAmzTargetAWSShield20160616DeleteSubscription: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSubscriptionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteSubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
