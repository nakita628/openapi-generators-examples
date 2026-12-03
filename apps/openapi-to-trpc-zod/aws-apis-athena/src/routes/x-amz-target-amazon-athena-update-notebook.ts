import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateNotebookInputSchema, UpdateNotebookOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaUpdateNotebookRouter = t.router({
  postXAmzTargetAmazonAthenaUpdateNotebook: t.procedure
    .input(UpdateNotebookInputSchema)
    .output(UpdateNotebookOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
