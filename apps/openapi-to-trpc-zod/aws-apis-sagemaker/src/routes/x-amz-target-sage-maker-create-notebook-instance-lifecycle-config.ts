import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateNotebookInstanceLifecycleConfigInputSchema,
  CreateNotebookInstanceLifecycleConfigOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateNotebookInstanceLifecycleConfigRouter = t.router({
  postXAmzTargetSageMakerCreateNotebookInstanceLifecycleConfig: t.procedure
    .input(CreateNotebookInstanceLifecycleConfigInputSchema)
    .output(CreateNotebookInstanceLifecycleConfigOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
