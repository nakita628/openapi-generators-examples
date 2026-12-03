import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetReactionsResponseSchema,
  GetRepliesResponseSchema,
  MessageActionRequestSchema,
  MessageRequestSchema,
  MessageResponseSchema,
  MessageWithPendingMetadataResponseSchema,
  ReactionRemovalResponseSchema,
  ReactionResponseSchema,
  SendReactionRequestSchema,
  UserObjectRequestSchema,
} from '../components'

const t = initTRPC.create()

export const messagesRouter = t.router({
  getMessagesId: t.procedure.output(MessageWithPendingMetadataResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMessagesId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessagesId: t.procedure.output(MessageResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMessagesIdAction: t.procedure
    .input(MessageActionRequestSchema)
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesIdCommit: t.procedure.output(MessageResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMessagesIdReaction: t.procedure
    .input(SendReactionRequestSchema)
    .output(ReactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessagesIdReactionType: t.procedure.output(ReactionRemovalResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMessagesIdReactions: t.procedure.output(GetReactionsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMessagesIdTranslate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesParentIdReplies: t.procedure.output(GetRepliesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
