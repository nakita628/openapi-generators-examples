import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateNotebookInstanceLifecycleConfigInputSchema,
  UpdateNotebookInstanceLifecycleConfigOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateNotebookInstanceLifecycleConfigRouter = t.router({
  postXAmzTargetSageMakerUpdateNotebookInstanceLifecycleConfig: t.procedure
    .input(UpdateNotebookInstanceLifecycleConfigInputSchema)
    .output(UpdateNotebookInstanceLifecycleConfigOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
