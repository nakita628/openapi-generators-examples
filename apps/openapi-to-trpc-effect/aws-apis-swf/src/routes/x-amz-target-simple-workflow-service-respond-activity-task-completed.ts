import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RespondActivityTaskCompletedInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceRespondActivityTaskCompletedRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceRespondActivityTaskCompleted: t.procedure
    .input(Schema.toStandardSchemaV1(RespondActivityTaskCompletedInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
