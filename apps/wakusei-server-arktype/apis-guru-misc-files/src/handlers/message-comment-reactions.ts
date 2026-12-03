import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      message_comment_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(MessageCommentReactionEntitySchema).array())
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
