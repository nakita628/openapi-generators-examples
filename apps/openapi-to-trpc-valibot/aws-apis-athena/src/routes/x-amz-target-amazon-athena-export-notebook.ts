import { initTRPC, TRPCError } from '@trpc/server'
import { ExportNotebookInputSchema, ExportNotebookOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaExportNotebookRouter = t.router({
  postXAmzTargetAmazonAthenaExportNotebook: t.procedure
    .input(ExportNotebookInputSchema)
    .output(ExportNotebookOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
