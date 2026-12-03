import { os } from '@orpc/server'
import * as z from 'zod'
import { CommentFullSchema } from '../components'

export const getCommentsCommentId = os
  .route({
    method: 'GET',
    path: '/comments/{comment_id}',
    tags: ['Comments'],
    summary: 'Get comment',
    description:
      'Retrieves the message and metadata for a specific comment, as well\nas information on the user who created the comment.',
    successDescription: 'Returns a full comment object.',
  })
  .input(
    z.object({
      comment_id: z.string(),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(CommentFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCommentsCommentId = os
  .route({
    method: 'PUT',
    path: '/comments/{comment_id}',
    tags: ['Comments'],
    summary: 'Update comment',
    description: 'Update the message of a comment.',
    successDescription: 'Returns the updated comment object.',
  })
  .input(
    z.object({
      comment_id: z.string(),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommentsCommentId = os
  .route({
    method: 'DELETE',
    path: '/comments/{comment_id}',
    tags: ['Comments'],
    summary: 'Remove comment',
    description: 'Permanently deletes a comment.',
    successStatus: 204,
    successDescription: 'Returns an empty response when the comment has been deleted.',
  })
  .input(z.object({ comment_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postComments = os
  .route({
    method: 'POST',
    path: '/comments',
    tags: ['Comments'],
    summary: 'Create comment',
    description:
      'Adds a comment by the user to a specific file, or\nas a reply to an other comment.',
    successStatus: 201,
    successDescription:
      'Returns the newly created comment object.\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields.',
  })
  .input(
    z.object({
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
