import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetNotebookMetadataInputSchema, GetNotebookMetadataOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetNotebookMetadataRouter = t.router({
  postXAmzTargetAmazonAthenaGetNotebookMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(GetNotebookMetadataInputSchema))
    .output(Schema.toStandardSchemaV1(GetNotebookMetadataOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
