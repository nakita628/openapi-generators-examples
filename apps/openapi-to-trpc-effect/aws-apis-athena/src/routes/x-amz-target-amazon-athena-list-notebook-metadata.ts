import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListNotebookMetadataInputSchema, ListNotebookMetadataOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListNotebookMetadataRouter = t.router({
  postXAmzTargetAmazonAthenaListNotebookMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(ListNotebookMetadataInputSchema))
    .output(Schema.toStandardSchemaV1(ListNotebookMetadataOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
