import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const commentsRouter = t.router({
  getCommentsCommentId: t.procedure.input(z.object({ comment_id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putCommentsCommentId: t.procedure
    .input(
      z.object({
        comment_id: z.string(),
        body: z
          .object({})
          .meta({
            examples: [
              {
                data: {
                  attributes: { content: 'changed comment content' },
                  id: '{comment_id}',
                  type: 'comments',
                },
              },
            ],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommentsCommentId: t.procedure.input(z.object({ comment_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
