import { os } from '@orpc/server'
import * as z from 'zod'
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
      message_comment_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.array(MessageCommentReactionEntitySchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
