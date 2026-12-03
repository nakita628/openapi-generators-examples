import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeReplayRequestSchema, DescribeReplayResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDescribeReplayRouter = t.router({
  postXAmzTargetAWSEventsDescribeReplay: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeReplayRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeReplayResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
