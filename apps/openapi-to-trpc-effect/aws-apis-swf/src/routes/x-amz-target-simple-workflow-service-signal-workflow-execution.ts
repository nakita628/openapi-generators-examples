import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SignalWorkflowExecutionInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceSignalWorkflowExecutionRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceSignalWorkflowExecution: t.procedure
    .input(Schema.toStandardSchemaV1(SignalWorkflowExecutionInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
