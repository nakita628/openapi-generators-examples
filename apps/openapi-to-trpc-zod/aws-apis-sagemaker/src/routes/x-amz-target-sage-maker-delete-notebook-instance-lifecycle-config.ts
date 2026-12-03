import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteNotebookInstanceLifecycleConfigInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteNotebookInstanceLifecycleConfigRouter = t.router({
  postXAmzTargetSageMakerDeleteNotebookInstanceLifecycleConfig: t.procedure
    .input(DeleteNotebookInstanceLifecycleConfigInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
