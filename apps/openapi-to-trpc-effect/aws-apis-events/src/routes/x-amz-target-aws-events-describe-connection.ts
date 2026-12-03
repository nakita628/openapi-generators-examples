import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeConnectionRequestSchema, DescribeConnectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDescribeConnectionRouter = t.router({
  postXAmzTargetAWSEventsDescribeConnection: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
