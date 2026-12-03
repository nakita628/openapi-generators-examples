import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CountOpenWorkflowExecutionsInputSchema, WorkflowExecutionCountSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceCountOpenWorkflowExecutionsRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceCountOpenWorkflowExecutions: t.procedure
    .input(Schema.toStandardSchemaV1(CountOpenWorkflowExecutionsInputSchema))
    .output(Schema.toStandardSchemaV1(WorkflowExecutionCountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
