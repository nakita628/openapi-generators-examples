import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeApiDestinationRequestSchema,
  DescribeApiDestinationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDescribeApiDestinationRouter = t.router({
  postXAmzTargetAWSEventsDescribeApiDestination: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeApiDestinationRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeApiDestinationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
