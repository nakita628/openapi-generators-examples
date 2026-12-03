import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeWorkflowExecutionInputSchema, WorkflowExecutionDetailSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceDescribeWorkflowExecutionRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceDescribeWorkflowExecution: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeWorkflowExecutionInputSchema))
    .output(Schema.toStandardSchemaV1(WorkflowExecutionDetailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
