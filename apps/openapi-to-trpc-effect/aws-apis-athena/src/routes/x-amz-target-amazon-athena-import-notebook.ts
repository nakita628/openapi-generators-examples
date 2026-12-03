import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImportNotebookInputSchema, ImportNotebookOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaImportNotebookRouter = t.router({
  postXAmzTargetAmazonAthenaImportNotebook: t.procedure
    .input(Schema.toStandardSchemaV1(ImportNotebookInputSchema))
    .output(Schema.toStandardSchemaV1(ImportNotebookOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
