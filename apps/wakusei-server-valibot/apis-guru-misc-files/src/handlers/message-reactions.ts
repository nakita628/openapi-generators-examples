import { os } from '@orpc/server'
import * as v from 'valibot'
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
      message_id: v.pipe(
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
  .output(v.array(MessageReactionEntitySchema))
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
