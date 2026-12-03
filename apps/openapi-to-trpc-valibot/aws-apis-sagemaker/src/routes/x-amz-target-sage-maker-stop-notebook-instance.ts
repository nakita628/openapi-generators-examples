import { initTRPC, TRPCError } from '@trpc/server'
import { StopNotebookInstanceInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopNotebookInstanceRouter = t.router({
  postXAmzTargetSageMakerStopNotebookInstance: t.procedure
    .input(StopNotebookInstanceInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
