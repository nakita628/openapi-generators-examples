import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CommentFullSchema } from '../components'

const t = initTRPC.create()

export const commentsRouter = t.router({
  getCommentsCommentId: t.procedure
    .input(z.object({ comment_id: z.string(), fields: z.array(z.string()).exactOptional() }))
    .output(CommentFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommentsCommentId: t.procedure
    .input(
      z.object({
        comment_id: z.string(),
        fields: z.array(z.string()).exactOptional(),
        message: z
          .string()
          .meta({
            description: 'The text of the comment to update.',
            examples: ['Review completed!'],
          })
          .exactOptional(),
      }),
    )
    .output(CommentFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommentsCommentId: t.procedure.input(z.object({ comment_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postComments: t.procedure
    .input(
      z.object({
        fields: z.array(z.string()).exactOptional(),
        message: z
          .string()
          .meta({
            description:
              'The text of the comment.\n\nTo mention a user, use the `tagged_message`\nparameter instead.',
            examples: ['Review completed!'],
          }),
        tagged_message: z
          .string()
          .meta({
            description:
              "The text of the comment, including `@[user_id:name]`\nsomewhere in the message to mention another user, which\nwill send them an email notification, letting them know\nthey have been mentioned.\n\nThe `user_id` is the target user's ID, where the `name`\ncan be any custom phrase. In the Box UI this name will\nlink to the user's profile.\n\nIf you are not mentioning another user, use `message`\ninstead.",
            examples: ['@[1234:John] Review completed!'],
          })
          .exactOptional(),
        item: z
          .object({
            id: z.string().meta({ description: 'The ID of the item.', examples: ['11446498'] }),
            type: z
              .enum(['file', 'comment'])
              .meta({
                description: 'The type of the item that this comment will be placed on.',
                examples: ['file'],
              }),
          })
          .meta({ description: 'The item to attach the comment to.' }),
      }),
    )
    .output(CommentFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
