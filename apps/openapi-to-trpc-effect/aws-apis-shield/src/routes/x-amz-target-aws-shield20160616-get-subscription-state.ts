import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetSubscriptionStateRequestSchema,
  GetSubscriptionStateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616GetSubscriptionStateRouter = t.router({
  postXAmzTargetAWSShield20160616GetSubscriptionState: t.procedure
    .input(Schema.toStandardSchemaV1(GetSubscriptionStateRequestSchema))
    .output(Schema.toStandardSchemaV1(GetSubscriptionStateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
