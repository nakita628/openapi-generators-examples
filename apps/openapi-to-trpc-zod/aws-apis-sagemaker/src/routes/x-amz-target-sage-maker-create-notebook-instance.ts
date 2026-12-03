import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateNotebookInstanceInputSchema,
  CreateNotebookInstanceOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateNotebookInstanceRouter = t.router({
  postXAmzTargetSageMakerCreateNotebookInstance: t.procedure
    .input(CreateNotebookInstanceInputSchema)
    .output(CreateNotebookInstanceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
