import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      message_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.array(MessageReactionEntitySchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
