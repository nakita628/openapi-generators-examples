import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteNotebookInputSchema, DeleteNotebookOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaDeleteNotebookRouter = t.router({
  postXAmzTargetAmazonAthenaDeleteNotebook: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteNotebookInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteNotebookOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
