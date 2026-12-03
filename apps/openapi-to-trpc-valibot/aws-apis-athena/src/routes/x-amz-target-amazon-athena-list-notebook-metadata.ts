import { initTRPC, TRPCError } from '@trpc/server'
import { ListNotebookMetadataInputSchema, ListNotebookMetadataOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListNotebookMetadataRouter = t.router({
  postXAmzTargetAmazonAthenaListNotebookMetadata: t.procedure
    .input(ListNotebookMetadataInputSchema)
    .output(ListNotebookMetadataOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
