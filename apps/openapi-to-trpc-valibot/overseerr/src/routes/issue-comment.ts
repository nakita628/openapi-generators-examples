import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IssueCommentSchema } from '../components'

const t = initTRPC.create()

export const issueCommentRouter = t.router({
  getIssueCommentCommentId: t.procedure
    .input(v.object({ commentId: v.pipe(v.string(), v.metadata({ examples: [1] })) }))
    .output(IssueCommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIssueCommentCommentId: t.procedure
    .input(
      v.object({
        commentId: v.pipe(v.string(), v.metadata({ examples: [1] })),
        message: v.optional(v.string()),
      }),
    )
    .output(IssueCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIssueCommentCommentId: t.procedure
    .input(v.object({ commentId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
