import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: type('string').describe('Message ID') }))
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
    type({
      id: type('string'),
      message: MessageRequestSchema,
      'pending_message_metadata?': type({ '[string]': 'string' }),
      'skip_enrich_url?': type('boolean').describe('Do not try to enrich the links within message'),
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
    type({
      id: type('string'),
      set: type({ '[string]': 'unknown' }).describe('Sets new field values'),
      'skip_enrich_url?': type('boolean').describe('Do not try to enrich the links within message'),
      unset: type('string[]').describe('Array of field names to unset'),
      'user?': UserObjectRequestSchema,
      'user_id?': type('string'),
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
    type({
      id: type('string').describe('Message ID to delete'),
      'hard?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Delete all message reactions and replies as well'),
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
    type({
      id: type('string').describe('Message ID'),
      'ID?': type('string'),
      form_data: type({ '[string]': 'string' }).describe('Data to execute command with'),
      'user?': UserObjectRequestSchema,
      'user_id?': type('string'),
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string').describe('Message ID to send reaction for'),
      'ID?': type('string'),
      'enforce_unique?': type('boolean').describe('Whether to replace all existing user reactions'),
      reaction: ReactionRequestSchema,
      'skip_push?': type('boolean').describe('Skips any mobile push notifications'),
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
    type({
      id: type('string').describe('Message ID to remove reaction from'),
      type: type('string').describe('Reaction type to remove'),
      'user_id?': type('string').describe('**Server-side only**. User ID which server acts upon'),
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
    type({
      id: type('string').describe('Message ID'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Number of records to return'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Number of records to offset'),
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
    type({
      id: type('string'),
      language: type
        .enumerated(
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
        )
        .describe('Language to translate message to'),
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
    type({
      parent_id: type('string').describe('ID of a message which replies to return'),
      'id_gte?': type('string'),
      'id_gt?': type('string'),
      'id_lte?': type('string'),
      'id_lt?': type('string'),
      'created_at_after_or_equal?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_at_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_at_before_or_equal?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_at_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'id_around?': type('string'),
      'created_at_around?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(GetRepliesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
