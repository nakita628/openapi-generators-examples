import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetMergeCommitInputSchema, GetMergeCommitOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetMergeCommitRouter = t.router({
  postXAmzTargetCodeCommit20150413GetMergeCommit: t.procedure
    .input(Schema.toStandardSchemaV1(GetMergeCommitInputSchema))
    .output(Schema.toStandardSchemaV1(GetMergeCommitOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
