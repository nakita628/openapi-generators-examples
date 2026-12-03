import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeEventSourceRequestSchema, DescribeEventSourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDescribeEventSourceRouter = t.router({
  postXAmzTargetAWSEventsDescribeEventSource: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEventSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeEventSourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
