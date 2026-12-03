import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RequestCancelWorkflowExecutionInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceRequestCancelWorkflowExecutionRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceRequestCancelWorkflowExecution: t.procedure
    .input(Schema.toStandardSchemaV1(RequestCancelWorkflowExecutionInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
