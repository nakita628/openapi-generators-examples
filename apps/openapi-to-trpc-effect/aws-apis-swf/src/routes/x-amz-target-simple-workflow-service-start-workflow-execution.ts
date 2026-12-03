import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RunSchema, StartWorkflowExecutionInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceStartWorkflowExecutionRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceStartWorkflowExecution: t.procedure
    .input(Schema.toStandardSchemaV1(StartWorkflowExecutionInputSchema))
    .output(Schema.toStandardSchemaV1(RunSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
