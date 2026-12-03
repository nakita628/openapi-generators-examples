import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      id: v.pipe(v.string(), v.description('Message ID'), v.metadata({ writeOnly: true })),
    }),
  )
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
    v.object({
      id: v.string(),
      message: MessageRequestSchema,
      pending_message_metadata: v.optional(v.record(v.string(), v.string())),
      skip_enrich_url: v.optional(
        v.pipe(v.boolean(), v.description('Do not try to enrich the links within message')),
      ),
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
    v.object({
      id: v.string(),
      set: v.pipe(v.record(v.string(), v.any()), v.description('Sets new field values')),
      skip_enrich_url: v.optional(
        v.pipe(v.boolean(), v.description('Do not try to enrich the links within message')),
      ),
      unset: v.pipe(v.array(v.string()), v.description('Array of field names to unset')),
      user: v.optional(UserObjectRequestSchema),
      user_id: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Message ID to delete'),
        v.metadata({ writeOnly: true }),
      ),
      hard: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Delete all message reactions and replies as well'),
          v.metadata({ writeOnly: true }),
        ),
      ),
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
    v.object({
      id: v.pipe(v.string(), v.description('Message ID'), v.metadata({ writeOnly: true })),
      ID: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      form_data: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Data to execute command with'),
      ),
      user: v.optional(UserObjectRequestSchema),
      user_id: v.optional(v.string()),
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
  .input(v.object({ id: v.pipe(v.string(), v.metadata({ writeOnly: true })) }))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Message ID to send reaction for'),
        v.metadata({ writeOnly: true }),
      ),
      ID: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      enforce_unique: v.optional(
        v.pipe(v.boolean(), v.description('Whether to replace all existing user reactions')),
      ),
      reaction: ReactionRequestSchema,
      skip_push: v.optional(
        v.pipe(v.boolean(), v.description('Skips any mobile push notifications')),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Message ID to remove reaction from'),
        v.metadata({ writeOnly: true }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Reaction type to remove'),
        v.metadata({ writeOnly: true }),
      ),
      user_id: v.optional(
        v.pipe(
          v.string(),
          v.description('**Server-side only**. User ID which server acts upon'),
          v.metadata({ writeOnly: true }),
        ),
      ),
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
    v.object({
      id: v.pipe(v.string(), v.description('Message ID'), v.metadata({ writeOnly: true })),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('Number of records to return'),
          v.metadata({ writeOnly: true }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('Number of records to offset'),
          v.metadata({ writeOnly: true }),
        ),
      ),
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
    v.object({
      id: v.string(),
      language: v.pipe(
        v.picklist([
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
        ]),
        v.description('Language to translate message to'),
      ),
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
    v.object({
      parent_id: v.pipe(
        v.string(),
        v.description('ID of a message which replies to return'),
        v.metadata({ writeOnly: true }),
      ),
      id_gte: v.optional(v.string()),
      id_gt: v.optional(v.string()),
      id_lte: v.optional(v.string()),
      id_lt: v.optional(v.string()),
      created_at_after_or_equal: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      created_at_after: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      created_at_before_or_equal: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      created_at_before: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      id_around: v.optional(v.string()),
      created_at_around: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(GetRepliesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
