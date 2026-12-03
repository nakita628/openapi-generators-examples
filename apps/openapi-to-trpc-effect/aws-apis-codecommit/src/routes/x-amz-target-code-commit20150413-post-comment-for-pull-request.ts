import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PostCommentForPullRequestInputSchema,
  PostCommentForPullRequestOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413PostCommentForPullRequestRouter = t.router({
  postXAmzTargetCodeCommit20150413PostCommentForPullRequest: t.procedure
    .input(Schema.toStandardSchemaV1(PostCommentForPullRequestInputSchema))
    .output(Schema.toStandardSchemaV1(PostCommentForPullRequestOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
