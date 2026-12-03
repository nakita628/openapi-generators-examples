import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeWorkflowTypeInputSchema, WorkflowTypeDetailSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceDescribeWorkflowTypeRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceDescribeWorkflowType: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeWorkflowTypeInputSchema))
    .output(Schema.toStandardSchemaV1(WorkflowTypeDetailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
