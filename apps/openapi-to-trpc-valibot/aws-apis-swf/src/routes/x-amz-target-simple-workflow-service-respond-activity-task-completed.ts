import { initTRPC, TRPCError } from '@trpc/server'
import { RespondActivityTaskCompletedInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceRespondActivityTaskCompletedRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceRespondActivityTaskCompleted: t.procedure
    .input(RespondActivityTaskCompletedInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
