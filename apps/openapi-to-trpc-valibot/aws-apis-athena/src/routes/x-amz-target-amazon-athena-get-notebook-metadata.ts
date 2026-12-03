import { initTRPC, TRPCError } from '@trpc/server'
import { GetNotebookMetadataInputSchema, GetNotebookMetadataOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetNotebookMetadataRouter = t.router({
  postXAmzTargetAmazonAthenaGetNotebookMetadata: t.procedure
    .input(GetNotebookMetadataInputSchema)
    .output(GetNotebookMetadataOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
