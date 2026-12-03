import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ExportNotebookInputSchema, ExportNotebookOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaExportNotebookRouter = t.router({
  postXAmzTargetAmazonAthenaExportNotebook: t.procedure
    .input(Schema.toStandardSchemaV1(ExportNotebookInputSchema))
    .output(Schema.toStandardSchemaV1(ExportNotebookOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
