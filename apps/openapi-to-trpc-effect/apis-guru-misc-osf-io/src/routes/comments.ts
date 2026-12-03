import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const commentsRouter = t.router({
  getCommentsCommentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ comment_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.String,
          body: Schema.Struct({}).annotate({
            jsonSchemaExamples: [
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommentsCommentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ comment_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
