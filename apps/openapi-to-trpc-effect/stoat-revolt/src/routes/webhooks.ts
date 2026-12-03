import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  FieldsWebhookSchema,
  IdSchema,
  InteractionsSchema,
  MasqueradeSchema,
  MessageSchema,
  ReplyIntentSchema,
  ResponseWebhookSchema,
  SendableEmbedSchema,
  WebhookSchema,
} from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  deleteWebhooksWebhookIdTokenMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: IdSchema, token: Schema.String, message_id: IdSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhooksWebhookIdTokenMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_id: IdSchema,
          token: Schema.String,
          message_id: IdSchema,
          content: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ).annotate({ description: 'New message content' }),
          ),
          embeds: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(SendableEmbedSchema).check(
                Schema.isMinLength(0),
                Schema.isMaxLength(10),
              ),
            ).annotate({ description: 'Embeds to include in the message' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookIdToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema, token: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksWebhookIdToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_id: IdSchema,
          token: Schema.String,
          nonce: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ),
            ).annotate({
              description:
                'Unique token to prevent duplicate message sending\n\n**This is deprecated and replaced by `Idempotency-Key`!**',
            }),
          ),
          content: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
              ),
            ).annotate({ description: 'Message content to send' }),
          ),
          attachments: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Attachments to include in message',
            }),
          ),
          replies: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ReplyIntentSchema)).annotate({
              description: 'Messages to reply to',
            }),
          ),
          embeds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(SendableEmbedSchema)).annotate({
              description:
                'Embeds to include in message\n\nText embed content contributes to the content length cap',
            }),
          ),
          masquerade: Schema.optionalKey(
            Schema.NullOr(MasqueradeSchema).annotate({
              description: 'Masquerade to apply to this message',
            }),
          ),
          interactions: Schema.optionalKey(
            Schema.NullOr(InteractionsSchema).annotate({
              description: 'Information about how this message should be interacted with',
            }),
          ),
          flags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({
              description:
                'Bitfield of message flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.MessageFlags.html',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookIdToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema, token: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhooksWebhookIdToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_id: IdSchema,
          token: Schema.String,
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 32, {
                  expected: 'a string of at most 32 characters',
                }),
              ),
            ).annotate({ description: 'Webhook name' }),
          ),
          avatar: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ).annotate({ description: 'Avatar ID' }),
          ),
          permissions: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                ),
            ).annotate({ description: 'Webhook permissions' }),
          ),
          remove: Schema.Array(FieldsWebhookSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Fields to remove from webhook' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema })))
    .output(Schema.toStandardSchemaV1(ResponseWebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_id: IdSchema,
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 32, {
                  expected: 'a string of at most 32 characters',
                }),
              ),
            ).annotate({ description: 'Webhook name' }),
          ),
          avatar: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ).annotate({ description: 'Avatar ID' }),
          ),
          permissions: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                ),
            ).annotate({ description: 'Webhook permissions' }),
          ),
          remove: Schema.Array(FieldsWebhookSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Fields to remove from webhook' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksWebhookIdTokenGithub: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema, token: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
