import { initTRPC, TRPCError } from '@trpc/server'
import { GetTableMetadataInputSchema, GetTableMetadataOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetTableMetadataRouter = t.router({
  postXAmzTargetAmazonAthenaGetTableMetadata: t.procedure
    .input(GetTableMetadataInputSchema)
    .output(GetTableMetadataOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
