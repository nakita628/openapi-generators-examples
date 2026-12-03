import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  getMessagesId: t.procedure
    .output(Schema.toStandardSchemaV1(MessageWithPendingMetadataResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMessagesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          set: Schema.Record(Schema.String, Schema.Unknown).annotate({
            description: 'Sets new field values',
          }),
          skip_enrich_url: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Do not try to enrich the links within message',
            }),
          ),
          unset: Schema.Array(Schema.String).annotate({
            description: 'Array of field names to unset',
          }),
          user: Schema.optionalKey(UserObjectRequestSchema),
          user_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          message: MessageRequestSchema,
          pending_message_metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          skip_enrich_url: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Do not try to enrich the links within message',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessagesId: t.procedure
    .output(Schema.toStandardSchemaV1(MessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesIdAction: t.procedure
    .input(Schema.toStandardSchemaV1(MessageActionRequestSchema))
    .output(Schema.toStandardSchemaV1(MessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesIdCommit: t.procedure
    .output(Schema.toStandardSchemaV1(MessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesIdReaction: t.procedure
    .input(Schema.toStandardSchemaV1(SendReactionRequestSchema))
    .output(Schema.toStandardSchemaV1(ReactionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessagesIdReactionType: t.procedure
    .output(Schema.toStandardSchemaV1(ReactionRemovalResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesIdReactions: t.procedure
    .output(Schema.toStandardSchemaV1(GetReactionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesIdTranslate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          language: Schema.Literals([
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
          ]).annotate({ description: 'Language to translate message to' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesParentIdReplies: t.procedure
    .output(Schema.toStandardSchemaV1(GetRepliesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
