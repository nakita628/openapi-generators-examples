import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeSubscriptionRequestSchema,
  DescribeSubscriptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DescribeSubscriptionRouter = t.router({
  postXAmzTargetAWSShield20160616DescribeSubscription: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeSubscriptionRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeSubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
