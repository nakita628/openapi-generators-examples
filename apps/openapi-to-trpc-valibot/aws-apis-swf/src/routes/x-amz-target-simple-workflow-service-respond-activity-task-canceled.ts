import { initTRPC, TRPCError } from '@trpc/server'
import { RespondActivityTaskCanceledInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceRespondActivityTaskCanceledRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceRespondActivityTaskCanceled: t.procedure
    .input(RespondActivityTaskCanceledInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
