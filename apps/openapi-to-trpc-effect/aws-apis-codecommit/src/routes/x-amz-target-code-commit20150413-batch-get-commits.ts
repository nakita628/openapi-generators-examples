import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchGetCommitsInputSchema, BatchGetCommitsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413BatchGetCommitsRouter = t.router({
  postXAmzTargetCodeCommit20150413BatchGetCommits: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetCommitsInputSchema))
    .output(Schema.toStandardSchemaV1(BatchGetCommitsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
