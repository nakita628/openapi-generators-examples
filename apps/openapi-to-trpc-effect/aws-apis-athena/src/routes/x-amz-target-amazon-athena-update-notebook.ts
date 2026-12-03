import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateNotebookInputSchema, UpdateNotebookOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaUpdateNotebookRouter = t.router({
  postXAmzTargetAmazonAthenaUpdateNotebook: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateNotebookInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateNotebookOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
