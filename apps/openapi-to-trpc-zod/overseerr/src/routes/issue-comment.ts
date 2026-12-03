import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IssueCommentSchema } from '../components'

const t = initTRPC.create()

export const issueCommentRouter = t.router({
  getIssueCommentCommentId: t.procedure
    .input(z.object({ commentId: z.string().meta({ examples: [1] }) }))
    .output(IssueCommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIssueCommentCommentId: t.procedure
    .input(
      z.object({
        commentId: z.string().meta({ examples: [1] }),
        message: z.string().exactOptional(),
      }),
    )
    .output(IssueCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIssueCommentCommentId: t.procedure
    .input(z.object({ commentId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
