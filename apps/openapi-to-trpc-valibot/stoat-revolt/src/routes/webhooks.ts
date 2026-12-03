import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ webhook_id: IdSchema, token: v.string(), message_id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhooksWebhookIdTokenMessageId: t.procedure
    .input(
      v.object({
        webhook_id: IdSchema,
        token: v.string(),
        message_id: IdSchema,
        content: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
            v.description('New message content'),
          ),
        ),
        embeds: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.array(SendableEmbedSchema), v.minLength(0), v.maxLength(10))),
            v.description('Embeds to include in the message'),
          ),
        ),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookIdToken: t.procedure
    .input(v.object({ webhook_id: IdSchema, token: v.string() }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksWebhookIdToken: t.procedure
    .input(
      v.object({
        webhook_id: IdSchema,
        token: v.string(),
        nonce: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
            v.description(
              'Unique token to prevent duplicate message sending\n\n**This is deprecated and replaced by `Idempotency-Key`!**',
            ),
          ),
        ),
        content: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(0))),
            v.description('Message content to send'),
          ),
        ),
        attachments: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Attachments to include in message'),
          ),
        ),
        replies: v.optional(
          v.pipe(v.nullable(v.array(ReplyIntentSchema)), v.description('Messages to reply to')),
        ),
        embeds: v.optional(
          v.pipe(
            v.nullable(v.array(SendableEmbedSchema)),
            v.description(
              'Embeds to include in message\n\nText embed content contributes to the content length cap',
            ),
          ),
        ),
        masquerade: v.optional(
          v.pipe(
            v.nullable(MasqueradeSchema),
            v.description('Masquerade to apply to this message'),
          ),
        ),
        interactions: v.optional(
          v.pipe(
            v.nullable(InteractionsSchema),
            v.description('Information about how this message should be interacted with'),
          ),
        ),
        flags: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
            ),
            v.description(
              'Bitfield of message flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.MessageFlags.html',
            ),
          ),
        ),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookIdToken: t.procedure
    .input(v.object({ webhook_id: IdSchema, token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhooksWebhookIdToken: t.procedure
    .input(
      v.object({
        webhook_id: IdSchema,
        token: v.string(),
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
            v.description('Webhook name'),
          ),
        ),
        avatar: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
            v.description('Avatar ID'),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(0n),
                v.maxValue(18446744073709551615n),
                v.minValue(0n),
              ),
            ),
            v.description('Webhook permissions'),
          ),
        ),
        remove: v.pipe(
          v.optional(v.array(FieldsWebhookSchema), []),
          v.description('Fields to remove from webhook'),
        ),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookId: t.procedure
    .input(v.object({ webhook_id: IdSchema }))
    .output(ResponseWebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookId: t.procedure.input(v.object({ webhook_id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchWebhooksWebhookId: t.procedure
    .input(
      v.object({
        webhook_id: IdSchema,
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
            v.description('Webhook name'),
          ),
        ),
        avatar: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
            v.description('Avatar ID'),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(0n),
                v.maxValue(18446744073709551615n),
                v.minValue(0n),
              ),
            ),
            v.description('Webhook permissions'),
          ),
        ),
        remove: v.pipe(
          v.optional(v.array(FieldsWebhookSchema), []),
          v.description('Fields to remove from webhook'),
        ),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksWebhookIdTokenGithub: t.procedure
    .input(v.object({ webhook_id: IdSchema, token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
