import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteNotebookInputSchema, DeleteNotebookOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaDeleteNotebookRouter = t.router({
  postXAmzTargetAmazonAthenaDeleteNotebook: t.procedure
    .input(DeleteNotebookInputSchema)
    .output(DeleteNotebookOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
