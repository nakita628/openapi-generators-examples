import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreatePresignedNotebookInstanceUrlInputSchema,
  CreatePresignedNotebookInstanceUrlOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreatePresignedNotebookInstanceUrlRouter = t.router({
  postXAmzTargetSageMakerCreatePresignedNotebookInstanceUrl: t.procedure
    .input(CreatePresignedNotebookInstanceUrlInputSchema)
    .output(CreatePresignedNotebookInstanceUrlOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
