import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateNotebookMetadataInputSchema,
  UpdateNotebookMetadataOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaUpdateNotebookMetadataRouter = t.router({
  postXAmzTargetAmazonAthenaUpdateNotebookMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateNotebookMetadataInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateNotebookMetadataOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
