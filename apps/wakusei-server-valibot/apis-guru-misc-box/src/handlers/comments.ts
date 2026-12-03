import { os } from '@orpc/server'
import * as v from 'valibot'
import { CommentSchema } from '../components'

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
      'Returns the newly created comment object.\n\nNot all available fields are returned by default. Use the\n[fields](#param-fields) query parameter to explicitly request\nany specific fields.',
  })
  .input(
    v.object({
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      item: v.optional(
        v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the item'),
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
      ),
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
    }),
  )
  .output(CommentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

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
    v.object({
      comment_id: v.string(),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(CommentSchema)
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
    v.object({
      comment_id: v.string(),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      message: v.optional(
        v.pipe(
          v.string(),
          v.description('The text of the comment to update'),
          v.metadata({ examples: ['Review completed!'] }),
        ),
      ),
    }),
  )
  .output(CommentSchema)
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
  .input(v.object({ comment_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
