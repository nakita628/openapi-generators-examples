import { os } from '@orpc/server'
import { type } from 'arktype'
import { MessageReactionEntitySchema } from '../components'

export const getMessageReactions = os
  .route({
    method: 'GET',
    path: '/message_reactions',
    tags: ['message_reactions'],
    summary: 'List Message Reactions',
    description: 'List Message Reactions',
    successDescription: 'A list of MessageReactions objects.',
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
      message_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(MessageReactionEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessageReactions = os
  .route({
    method: 'POST',
    path: '/message_reactions',
    tags: ['message_reactions'],
    summary: 'Create Message Reaction',
    description: 'Create Message Reaction',
    successStatus: 201,
    successDescription: 'The MessageReactions object.',
  })
  .output(MessageReactionEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessageReactionsId = os
  .route({
    method: 'GET',
    path: '/message_reactions/{id}',
    tags: ['message_reactions'],
    summary: 'Show Message Reaction',
    description: 'Show Message Reaction',
    successDescription: 'The MessageReactions object.',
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
  .output(MessageReactionEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMessageReactionsId = os
  .route({
    method: 'DELETE',
    path: '/message_reactions/{id}',
    tags: ['message_reactions'],
    summary: 'Delete Message Reaction',
    description: 'Delete Message Reaction',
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
