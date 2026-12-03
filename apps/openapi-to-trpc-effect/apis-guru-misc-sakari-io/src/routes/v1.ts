import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  CampaignResponseSchema,
  CampaignsResponseSchema,
  ContactRequestSchema,
  ContactResponseSchema,
  ContactUploadResponseSchema,
  ContactsResponseSchema,
  ConversationResponseSchema,
  ConversationsResponseSchema,
  MessageResponseSchema,
  MessagesResponseSchema,
  SendMessagesResponseSchema,
  ShareFileResponseSchema,
  TemplateResponseSchema,
  TemplatesResponseSchema,
  WebhookResponseSchema,
  WebhooksResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1AccountsAccountIdCampaigns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          offset: Schema.optionalKey(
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              ),
          ),
          limit: Schema.optionalKey(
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
                Schema.isLessThanOrEqualToBigInt(100n),
              ),
          ),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CampaignsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdCampaigns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          filters: Schema.optionalKey(
            Schema.Struct({
              attributes: Schema.optionalKey(Schema.Array(Schema.String)),
              contacts: Schema.optionalKey(Schema.Array(Schema.String)),
              tags: Schema.optionalKey(Schema.Array(Schema.String)),
            }),
          ),
          template: Schema.optionalKey(Schema.String),
          trigger: Schema.optionalKey(
            Schema.Struct({
              code: Schema.optionalKey(
                Schema.Literals(['M', 'S', 'FU']).annotate({
                  description:
                    'Campaign type specifies how it sources contacts and what event triggers its execution  Sort order\n  * `M` - Manual\n  * `S` - Scheduled\n  * `FU` - File Upload\n',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CampaignResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdCampaignsCampaignId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, campaignId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CampaignResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountsAccountIdCampaignsCampaignId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, campaignId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CampaignResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdCampaignsCampaignId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, campaignId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          offset: Schema.optionalKey(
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              ),
          ),
          limit: Schema.optionalKey(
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
                Schema.isLessThanOrEqualToBigInt(100n),
              ),
          ),
          firstName: Schema.optionalKey(Schema.String),
          lastName: Schema.optionalKey(Schema.String),
          mobile: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          mergeStrategy: Schema.optionalKey(Schema.Literals(['append', 'core', 'remove'])),
          body: ContactRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([ContactsResponseSchema, ContactUploadResponseSchema]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdContactsContactId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, contactId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountsAccountIdContactsContactId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, contactId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdContactsContactId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, contactId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdConversations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          offset: Schema.optionalKey(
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              ),
          ),
          limit: Schema.optionalKey(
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
                Schema.isLessThanOrEqualToBigInt(100n),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdConversationsConversationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, conversationId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountsAccountIdConversationsConversationIdClose: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, conversationId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          offset: Schema.optionalKey(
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              ),
          ),
          limit: Schema.optionalKey(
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
                Schema.isLessThanOrEqualToBigInt(100n),
              ),
          ),
          contactId: Schema.optionalKey(Schema.String),
          conversationId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          contacts: Schema.optionalKey(Schema.Array(ContactRequestSchema)),
          conversationStrategy: Schema.optionalKey(Schema.String),
          conversations: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of conversation ids to send messages to',
            }),
          ),
          filters: Schema.optionalKey(
            Schema.Struct({
              attributes: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              tags: Schema.optionalKey(Schema.Array(Schema.String)),
            }),
          ),
          media: Schema.optionalKey(
            Schema.Array(Schema.Struct({ url: Schema.optionalKey(Schema.String) })).annotate({
              description: 'List of media objects to attach to message',
            }),
          ),
          phoneNumberFilter: Schema.optionalKey(
            Schema.Struct({
              group: Schema.optionalKey(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
            }),
          ),
          template: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['SMS', 'MMS'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SendMessagesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdMessagesMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, messageId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          offset: Schema.optionalKey(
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              ),
          ),
          limit: Schema.optionalKey(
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
                Schema.isLessThanOrEqualToBigInt(100n),
              ),
          ),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplatesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          name: Schema.optionalKey(Schema.String),
          template: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Hi {{{firstName}}}. Grab 20% off today only at ABC Shoes'],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['SMS', 'Web']).annotate({ jsonSchemaExamples: ['SMS'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplatesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTemplatesTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountsAccountIdTemplatesTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdTemplatesTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebhooksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            accountId: Schema.String,
            eventTypes: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'contact-created',
                  'contact-updated',
                  'contact-removed',
                  'message-received',
                  'message-sent',
                  'message-status',
                  'conversation-started',
                  'contact-opt-out',
                  'contact-opt-in',
                  'list-opt-out',
                  'list-opt-in',
                ]),
              ),
            ),
            url: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                jsonSchemaExamples: ['https://myserver.com/send/callback/here'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['callbackUrl'].every((key) => key in input))),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdWebhooksUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String, url: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ToolsSharefile: t.procedure
    .output(Schema.toStandardSchemaV1(ShareFileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
