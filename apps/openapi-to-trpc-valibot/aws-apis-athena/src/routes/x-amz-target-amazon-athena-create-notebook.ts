import { initTRPC, TRPCError } from '@trpc/server'
import { CreateNotebookInputSchema, CreateNotebookOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaCreateNotebookRouter = t.router({
  postXAmzTargetAmazonAthenaCreateNotebook: t.procedure
    .input(CreateNotebookInputSchema)
    .output(CreateNotebookOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
