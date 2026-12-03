import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PostCommentForComparedCommitInputSchema,
  PostCommentForComparedCommitOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413PostCommentForComparedCommitRouter = t.router({
  postXAmzTargetCodeCommit20150413PostCommentForComparedCommit: t.procedure
    .input(Schema.toStandardSchemaV1(PostCommentForComparedCommitInputSchema))
    .output(Schema.toStandardSchemaV1(PostCommentForComparedCommitOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
