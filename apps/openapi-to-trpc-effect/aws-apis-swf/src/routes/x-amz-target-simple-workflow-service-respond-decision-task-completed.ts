import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RespondDecisionTaskCompletedInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceRespondDecisionTaskCompletedRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceRespondDecisionTaskCompleted: t.procedure
    .input(Schema.toStandardSchemaV1(RespondDecisionTaskCompletedInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
