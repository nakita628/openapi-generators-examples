import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeExecutionRequestSchema, DescribeExecutionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDescribeExecutionRouter = t.router({
  postXAmzTargetTransferServiceDescribeExecution: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeExecutionRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
