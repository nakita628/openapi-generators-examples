import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateSubscriptionRequestSchema, UpdateSubscriptionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616UpdateSubscriptionRouter = t.router({
  postXAmzTargetAWSShield20160616UpdateSubscription: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSubscriptionRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateSubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
