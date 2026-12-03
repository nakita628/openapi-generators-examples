import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const commentsRouter = t.router({
  getCommentsCommentId: t.procedure.input(v.object({ comment_id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putCommentsCommentId: t.procedure
    .input(
      v.object({
        comment_id: v.string(),
        body: v.pipe(
          v.object({}),
          v.metadata({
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
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommentsCommentId: t.procedure.input(v.object({ comment_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
