import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ChannelIntegrationParticipantSchema,
  CollectionResponseWithTotalPublicChannelAccountSchema,
  CollectionResponseWithTotalPublicChannelIntegrationChannelSchema,
  ContactAttachmentSchema,
  FileAttachmentSchema,
  LocationAttachmentSchema,
  MessageHeaderAttachmentSchema,
  PreResolvedContactsSchema,
  PublicChannelAccountSchema,
  PublicChannelAccountStagingTokenSchema,
  PublicChannelIntegrationChannelCreateSchema,
  PublicChannelIntegrationChannelSchema,
  PublicConversationsMessageSchema,
  PublicDeliveryIdentifierSchema,
  QuickRepliesAttachmentSchema,
  SocialMetadataIntegrationAttachmentSchema,
  UnsupportedContentAttachmentSchema,
} from '../components'

const t = initTRPC.create()

export const conversationsRouter = t.router({
  getConversationsCustomChannels202609: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          defaultPageLength: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(CollectionResponseWithTotalPublicChannelIntegrationChannelSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsCustomChannels202609: t.procedure
    .input(Schema.toStandardSchemaV1(PublicChannelIntegrationChannelCreateSchema))
    .output(Schema.toStandardSchemaV1(PublicChannelIntegrationChannelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsCustomChannels202609ChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicChannelIntegrationChannelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsCustomChannels202609ChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConversationsCustomChannels202609ChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          capabilities: Schema.Record(
            Schema.String,
            Schema.Struct({}).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({
            description:
              'An object that defines the capabilities of the channel. This can include various properties that describe what the channel can do.',
            jsonSchemaExamples: [null],
          }),
          channelAccountConnectionRedirectUrl: Schema.Struct({}).annotate({
            description:
              'An object representing the URL used to redirect for channel account connection.',
            jsonSchemaExamples: [null],
          }),
          channelDescription: Schema.Struct({}).annotate({
            description: 'An object containing the description of the channel.',
            jsonSchemaExamples: [null],
          }),
          channelLogoUrl: Schema.Struct({}).annotate({
            description: "An object representing the URL of the channel's logo.",
            jsonSchemaExamples: [null],
          }),
          name: Schema.Struct({}).annotate({
            description: 'An object representing the name of the channel.',
            jsonSchemaExamples: [null],
          }),
          webhookUrl: Schema.Struct({}).annotate({
            description:
              'An object representing the URL for the webhook associated with the channel.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicChannelIntegrationChannelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConversationsCustomChannels202609ChannelIdChannelAccountStagingTokensAccountToken:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            accountToken: Schema.String.annotate({ jsonSchemaExamples: [null] }),
            channelId: Schema.Number.check(Schema.isInt32()).annotate({
              jsonSchemaExamples: [null],
            }),
            accountName: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A string representing the name of the account associated with the staging token.',
                jsonSchemaExamples: [null],
              }),
            ),
            deliveryIdentifier: Schema.optionalKey(PublicDeliveryIdentifierSchema),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(PublicChannelAccountStagingTokenSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getConversationsCustomChannels202609ChannelIdChannelAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [null] })),
          defaultPageLength: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
          deliveryIdentifierType: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'HS_EMAIL_ADDRESS',
                'HS_PHONE_NUMBER',
                'HS_SHORT_CODE',
                'CHANNEL_SPECIFIC_OPAQUE_ID',
              ]).annotate({ jsonSchemaExamples: [null] }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          deliveryIdentifierValue: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseWithTotalPublicChannelAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsCustomChannels202609ChannelIdChannelAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          authorized: Schema.Boolean.annotate({
            description: 'A boolean indicating whether the channel account is authorized.',
            jsonSchemaExamples: [null],
          }),
          deliveryIdentifier: Schema.optionalKey(PublicDeliveryIdentifierSchema),
          inboxId: Schema.String.annotate({
            description:
              'The unique identifier for the inbox associated with this channel account. It is a string.',
            jsonSchemaExamples: [null],
          }),
          name: Schema.String.annotate({
            description: 'The name of the channel account. It is a string.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicChannelAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelAccountId: Schema.Union([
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
            )
            .annotate({ jsonSchemaExamples: [null] }),
          channelId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { jsonSchemaExamples: [null] },
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicChannelAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelAccountId: Schema.Union([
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
            )
            .annotate({ jsonSchemaExamples: [null] }),
          channelId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          authorized: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'A boolean indicating whether the channel account is authorized.',
              jsonSchemaExamples: [null],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string representing the name of the channel account.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicChannelAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsCustomChannels202609ChannelIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          associateWithContactId: Schema.optionalKey(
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
              )
              .annotate({
                description: 'The ID of the contact with which this message should be associated.',
                jsonSchemaExamples: [null],
              }),
          ),
          attachments: Schema.Array(
            Schema.Union([
              FileAttachmentSchema,
              LocationAttachmentSchema,
              ContactAttachmentSchema,
              UnsupportedContentAttachmentSchema,
              MessageHeaderAttachmentSchema,
              QuickRepliesAttachmentSchema,
              SocialMetadataIntegrationAttachmentSchema,
            ]).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({
            description:
              'An array of attachments included with the message, which can be files, locations, contacts, or other supported types.',
            jsonSchemaExamples: [null],
          }),
          channelAccountId: Schema.String.annotate({
            description: 'The ID of the channel account through which the message is sent.',
            jsonSchemaExamples: [null],
          }),
          inReplyToId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the message this message is replying to.',
              jsonSchemaExamples: [null],
            }),
          ),
          integrationIdempotencyId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique identifier to ensure idempotency of the message within the integration.',
              jsonSchemaExamples: [null],
            }),
          ),
          integrationThreadId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A unique identifier for the thread within the integration.',
              jsonSchemaExamples: [null],
            }),
          ),
          messageDirection: Schema.Literals(['INCOMING', 'OUTGOING']).annotate({
            description:
              "The direction of the message, indicating whether it is 'INCOMING' or 'OUTGOING'.",
            jsonSchemaExamples: [null],
          }),
          preResolvedContacts: Schema.optionalKey(PreResolvedContactsSchema),
          recipients: Schema.Array(ChannelIntegrationParticipantSchema).annotate({
            description: 'An array of participants representing the recipients of the message.',
            jsonSchemaExamples: [null],
          }),
          richText: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The rich text content of the message, allowing for formatting.',
              jsonSchemaExamples: [null],
            }),
          ),
          senders: Schema.Array(ChannelIntegrationParticipantSchema).annotate({
            description: 'An array of participants representing the senders of the message.',
            jsonSchemaExamples: [null],
          }),
          text: Schema.String.annotate({
            description: 'The plain text content of the message.',
            jsonSchemaExamples: [null],
          }),
          timestamp: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The date and time when the message was created, in ISO 8601 format.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicConversationsMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsCustomChannels202609ChannelIdMessagesMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          messageId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicConversationsMessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConversationsCustomChannels202609ChannelIdMessagesMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          messageId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          errorMessage: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string containing an error message, if applicable.',
              jsonSchemaExamples: [null],
            }),
          ),
          statusType: Schema.Literals(['FAILED', 'READ', 'SENT']).annotate({
            description: 'Valid status are SENT, FAILED, and READ',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicConversationsMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
