import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CountClosedWorkflowExecutionsInputSchema,
  WorkflowExecutionCountSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceCountClosedWorkflowExecutionsRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceCountClosedWorkflowExecutions: t.procedure
    .input(Schema.toStandardSchemaV1(CountClosedWorkflowExecutionsInputSchema))
    .output(Schema.toStandardSchemaV1(WorkflowExecutionCountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
