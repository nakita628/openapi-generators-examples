import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeWorkflowRequestSchema, DescribeWorkflowResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDescribeWorkflowRouter = t.router({
  postXAmzTargetTransferServiceDescribeWorkflow: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeWorkflowRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeWorkflowResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
