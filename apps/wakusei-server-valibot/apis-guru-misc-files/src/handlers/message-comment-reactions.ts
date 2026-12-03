import { os } from '@orpc/server'
import * as v from 'valibot'
import { MessageCommentReactionEntitySchema } from '../components'

export const getMessageCommentReactions = os
  .route({
    method: 'GET',
    path: '/message_comment_reactions',
    tags: ['message_comment_reactions'],
    summary: 'List Message Comment Reactions',
    description: 'List Message Comment Reactions',
    successDescription: 'A list of MessageCommentReactions objects.',
  })
  .input(
    v.object({
      user_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      message_comment_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(MessageCommentReactionEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessageCommentReactions = os
  .route({
    method: 'POST',
    path: '/message_comment_reactions',
    tags: ['message_comment_reactions'],
    summary: 'Create Message Comment Reaction',
    description: 'Create Message Comment Reaction',
    successStatus: 201,
    successDescription: 'The MessageCommentReactions object.',
  })
  .output(MessageCommentReactionEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessageCommentReactionsId = os
  .route({
    method: 'GET',
    path: '/message_comment_reactions/{id}',
    tags: ['message_comment_reactions'],
    summary: 'Show Message Comment Reaction',
    description: 'Show Message Comment Reaction',
    successDescription: 'The MessageCommentReactions object.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(MessageCommentReactionEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMessageCommentReactionsId = os
  .route({
    method: 'DELETE',
    path: '/message_comment_reactions/{id}',
    tags: ['message_comment_reactions'],
    summary: 'Delete Message Comment Reaction',
    description: 'Delete Message Comment Reaction',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
