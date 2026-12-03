import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateNotebookInputSchema, CreateNotebookOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaCreateNotebookRouter = t.router({
  postXAmzTargetAmazonAthenaCreateNotebook: t.procedure
    .input(Schema.toStandardSchemaV1(CreateNotebookInputSchema))
    .output(Schema.toStandardSchemaV1(CreateNotebookOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
