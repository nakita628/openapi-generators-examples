import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchGetRepositoriesInputSchema, BatchGetRepositoriesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413BatchGetRepositoriesRouter = t.router({
  postXAmzTargetCodeCommit20150413BatchGetRepositories: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetRepositoriesInputSchema))
    .output(Schema.toStandardSchemaV1(BatchGetRepositoriesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
