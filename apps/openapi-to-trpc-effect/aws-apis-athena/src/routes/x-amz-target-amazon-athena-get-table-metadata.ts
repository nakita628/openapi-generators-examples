import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetTableMetadataInputSchema, GetTableMetadataOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetTableMetadataRouter = t.router({
  postXAmzTargetAmazonAthenaGetTableMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(GetTableMetadataInputSchema))
    .output(Schema.toStandardSchemaV1(GetTableMetadataOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
