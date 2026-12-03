import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateUnreferencedMergeCommitInputSchema,
  CreateUnreferencedMergeCommitOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413CreateUnreferencedMergeCommitRouter = t.router({
  postXAmzTargetCodeCommit20150413CreateUnreferencedMergeCommit: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUnreferencedMergeCommitInputSchema))
    .output(Schema.toStandardSchemaV1(CreateUnreferencedMergeCommitOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
