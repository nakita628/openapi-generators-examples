import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TerminateWorkflowExecutionInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceTerminateWorkflowExecutionRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceTerminateWorkflowExecution: t.procedure
    .input(Schema.toStandardSchemaV1(TerminateWorkflowExecutionInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
