import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribePartnerEventSourceRequestSchema,
  DescribePartnerEventSourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDescribePartnerEventSourceRouter = t.router({
  postXAmzTargetAWSEventsDescribePartnerEventSource: t.procedure
    .input(Schema.toStandardSchemaV1(DescribePartnerEventSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribePartnerEventSourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
