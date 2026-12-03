import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RespondActivityTaskCanceledInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceRespondActivityTaskCanceledRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceRespondActivityTaskCanceled: t.procedure
    .input(Schema.toStandardSchemaV1(RespondActivityTaskCanceledInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
