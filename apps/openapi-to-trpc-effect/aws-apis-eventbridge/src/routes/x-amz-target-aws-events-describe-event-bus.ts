import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeEventBusRequestSchema, DescribeEventBusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDescribeEventBusRouter = t.router({
  postXAmzTargetAWSEventsDescribeEventBus: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEventBusRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeEventBusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
