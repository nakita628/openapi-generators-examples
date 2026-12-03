import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GetReactionsResponseSchema,
  GetRepliesResponseSchema,
  MessageRequestSchema,
  MessageResponseSchema,
  MessageWithPendingMetadataResponseSchema,
  ReactionRemovalResponseSchema,
  ReactionRequestSchema,
  ReactionResponseSchema,
  UserObjectRequestSchema,
} from '../components'

export const getMessagesId = os
  .route({
    method: 'GET',
    path: '/messages/{id}',
    tags: ['Messages'],
    summary: 'Get message',
    description: 'Returns message by ID',
    successDescription: 'Successful response',
  })
  .input(z.object({ id: z.string().meta({ description: 'Message ID', writeOnly: true }) }))
  .output(MessageWithPendingMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesId = os
  .route({
    method: 'POST',
    path: '/messages/{id}',
    tags: ['Messages'],
    summary: 'Update message',
    description: 'Updates message with new data',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      id: z.string(),
      message: MessageRequestSchema,
      pending_message_metadata: z.record(z.string(), z.string()).exactOptional(),
      skip_enrich_url: z
        .boolean()
        .meta({ description: 'Do not try to enrich the links within message' })
        .exactOptional(),
    }),
  )
  .output(MessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMessagesId = os
  .route({
    method: 'PUT',
    path: '/messages/{id}',
    tags: ['Messages'],
    summary: 'Partially message update',
    description: 'Updates certain fields of the message',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      id: z.string(),
      set: z.record(z.string(), z.any()).meta({ description: 'Sets new field values' }),
      skip_enrich_url: z
        .boolean()
        .meta({ description: 'Do not try to enrich the links within message' })
        .exactOptional(),
      unset: z.array(z.string()).meta({ description: 'Array of field names to unset' }),
      user: UserObjectRequestSchema.exactOptional(),
      user_id: z.string().exactOptional(),
    }),
  )
  .output(MessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMessagesId = os
  .route({
    method: 'DELETE',
    path: '/messages/{id}',
    tags: ['Messages'],
    summary: 'Delete message',
    description: 'Deletes message',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      id: z.string().meta({ description: 'Message ID to delete', writeOnly: true }),
      hard: z
        .stringbool()
        .meta({ description: 'Delete all message reactions and replies as well', writeOnly: true })
        .exactOptional(),
    }),
  )
  .output(MessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesIdAction = os
  .route({
    method: 'POST',
    path: '/messages/{id}/action',
    tags: ['Messages'],
    summary: 'Run message command action',
    description: 'Executes message command action with given parameters',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      id: z.string().meta({ description: 'Message ID', writeOnly: true }),
      ID: z.string().meta({ writeOnly: true }).exactOptional(),
      form_data: z
        .record(z.string(), z.string())
        .meta({ description: 'Data to execute command with' }),
      user: UserObjectRequestSchema.exactOptional(),
      user_id: z.string().exactOptional(),
    }),
  )
  .output(MessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesIdCommit = os
  .route({
    method: 'POST',
    path: '/messages/{id}/commit',
    summary: 'Commit message',
    description: 'Commits a pending message, which will make it visible in the channel',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(z.object({ id: z.string().meta({ writeOnly: true }) }))
  .output(MessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesIdReaction = os
  .route({
    method: 'POST',
    path: '/messages/{id}/reaction',
    tags: ['Messages', 'Reactions'],
    summary: 'Send reaction',
    description: 'Sends reaction to specified message',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      id: z.string().meta({ description: 'Message ID to send reaction for', writeOnly: true }),
      ID: z.string().meta({ writeOnly: true }).exactOptional(),
      enforce_unique: z
        .boolean()
        .meta({ description: 'Whether to replace all existing user reactions' })
        .exactOptional(),
      reaction: ReactionRequestSchema,
      skip_push: z
        .boolean()
        .meta({ description: 'Skips any mobile push notifications' })
        .exactOptional(),
    }),
  )
  .output(ReactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMessagesIdReactionType = os
  .route({
    method: 'DELETE',
    path: '/messages/{id}/reaction/{type}',
    tags: ['Messages', 'Reactions'],
    summary: 'Delete reaction',
    description: 'Removes user reaction from the message',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      id: z.string().meta({ description: 'Message ID to remove reaction from', writeOnly: true }),
      type: z.string().meta({ description: 'Reaction type to remove', writeOnly: true }),
      user_id: z
        .string()
        .meta({
          description: '**Server-side only**. User ID which server acts upon',
          writeOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(ReactionRemovalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagesIdReactions = os
  .route({
    method: 'GET',
    path: '/messages/{id}/reactions',
    tags: ['Messages', 'Reactions'],
    summary: 'Get reactions',
    description: 'Returns list of reactions of specific message',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      id: z.string().meta({ description: 'Message ID', writeOnly: true }),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Number of records to return', writeOnly: true })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Number of records to offset', writeOnly: true })
        .exactOptional(),
    }),
  )
  .output(GetReactionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesIdTranslate = os
  .route({
    method: 'POST',
    path: '/messages/{id}/translate',
    tags: ['Messages'],
    summary: 'Translate message',
    description: 'Translates message to a given language using automated translation software',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      id: z.string(),
      language: z
        .enum([
          'af',
          'sq',
          'am',
          'ar',
          'az',
          'bn',
          'bs',
          'bg',
          'zh',
          'zh-TW',
          'hr',
          'cs',
          'da',
          'fa-AF',
          'nl',
          'en',
          'et',
          'fi',
          'fr',
          'fr-CA',
          'ka',
          'de',
          'el',
          'ha',
          'he',
          'hi',
          'hu',
          'id',
          'it',
          'ja',
          'ko',
          'lv',
          'ms',
          'no',
          'fa',
          'ps',
          'pl',
          'pt',
          'ro',
          'ru',
          'sr',
          'sk',
          'sl',
          'so',
          'es',
          'es-MX',
          'sw',
          'sv',
          'tl',
          'ta',
          'th',
          'tr',
          'uk',
          'ur',
          'vi',
        ])
        .meta({ description: 'Language to translate message to' }),
    }),
  )
  .output(MessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagesParentIdReplies = os
  .route({
    method: 'GET',
    path: '/messages/{parent_id}/replies',
    tags: ['Messages'],
    summary: 'Get replies',
    description: 'Returns replies (thread) of the message',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent_id: z
        .string()
        .meta({ description: 'ID of a message which replies to return', writeOnly: true }),
      id_gte: z.string().exactOptional(),
      id_gt: z.string().exactOptional(),
      id_lte: z.string().exactOptional(),
      id_lt: z.string().exactOptional(),
      created_at_after_or_equal: z.iso.datetime({ offset: true }).exactOptional(),
      created_at_after: z.iso.datetime({ offset: true }).exactOptional(),
      created_at_before_or_equal: z.iso.datetime({ offset: true }).exactOptional(),
      created_at_before: z.iso.datetime({ offset: true }).exactOptional(),
      id_around: z.string().exactOptional(),
      created_at_around: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(GetRepliesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
