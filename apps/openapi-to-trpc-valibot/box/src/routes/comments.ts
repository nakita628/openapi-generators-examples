import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CommentFullSchema } from '../components'

const t = initTRPC.create()

export const commentsRouter = t.router({
  getCommentsCommentId: t.procedure
    .input(v.object({ comment_id: v.string(), fields: v.optional(v.array(v.string())) }))
    .output(CommentFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommentsCommentId: t.procedure
    .input(
      v.object({
        comment_id: v.string(),
        fields: v.optional(v.array(v.string())),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description('The text of the comment to update.'),
            v.metadata({ examples: ['Review completed!'] }),
          ),
        ),
      }),
    )
    .output(CommentFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommentsCommentId: t.procedure.input(v.object({ comment_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postComments: t.procedure
    .input(
      v.object({
        fields: v.optional(v.array(v.string())),
        message: v.pipe(
          v.string(),
          v.description(
            'The text of the comment.\n\nTo mention a user, use the `tagged_message`\nparameter instead.',
          ),
          v.metadata({ examples: ['Review completed!'] }),
        ),
        tagged_message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The text of the comment, including `@[user_id:name]`\nsomewhere in the message to mention another user, which\nwill send them an email notification, letting them know\nthey have been mentioned.\n\nThe `user_id` is the target user's ID, where the `name`\ncan be any custom phrase. In the Box UI this name will\nlink to the user's profile.\n\nIf you are not mentioning another user, use `message`\ninstead.",
            ),
            v.metadata({ examples: ['@[1234:John] Review completed!'] }),
          ),
        ),
        item: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the item.'),
              v.metadata({ examples: ['11446498'] }),
            ),
            type: v.pipe(
              v.picklist(['file', 'comment']),
              v.description('The type of the item that this comment will be placed on.'),
              v.metadata({ examples: ['file'] }),
            ),
          }),
          v.description('The item to attach the comment to.'),
        ),
      }),
    )
    .output(CommentFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
