import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateNotebookMetadataInputSchema,
  UpdateNotebookMetadataOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaUpdateNotebookMetadataRouter = t.router({
  postXAmzTargetAmazonAthenaUpdateNotebookMetadata: t.procedure
    .input(UpdateNotebookMetadataInputSchema)
    .output(UpdateNotebookMetadataOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
