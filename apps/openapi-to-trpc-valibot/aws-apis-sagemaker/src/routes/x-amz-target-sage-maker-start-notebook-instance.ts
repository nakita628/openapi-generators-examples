import { initTRPC, TRPCError } from '@trpc/server'
import { StartNotebookInstanceInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStartNotebookInstanceRouter = t.router({
  postXAmzTargetSageMakerStartNotebookInstance: t.procedure
    .input(StartNotebookInstanceInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
