import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          defaultPageLength: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
          sort: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    )
    .output(CollectionResponseWithTotalPublicChannelIntegrationChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsCustomChannels202609: t.procedure
    .input(PublicChannelIntegrationChannelCreateSchema)
    .output(PublicChannelIntegrationChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsCustomChannels202609ChannelId: t.procedure
    .input(
      v.object({
        channelId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicChannelIntegrationChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsCustomChannels202609ChannelId: t.procedure
    .input(
      v.object({
        channelId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConversationsCustomChannels202609ChannelId: t.procedure
    .input(
      v.object({
        channelId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        capabilities: v.pipe(
          v.record(v.string(), v.pipe(v.partial(v.object({})), v.metadata({ examples: [null] }))),
          v.description(
            'An object that defines the capabilities of the channel. This can include various properties that describe what the channel can do.',
          ),
          v.metadata({ examples: [null] }),
        ),
        channelAccountConnectionRedirectUrl: v.pipe(
          v.partial(v.object({})),
          v.description(
            'An object representing the URL used to redirect for channel account connection.',
          ),
          v.metadata({ examples: [null] }),
        ),
        channelDescription: v.pipe(
          v.partial(v.object({})),
          v.description('An object containing the description of the channel.'),
          v.metadata({ examples: [null] }),
        ),
        channelLogoUrl: v.pipe(
          v.partial(v.object({})),
          v.description("An object representing the URL of the channel's logo."),
          v.metadata({ examples: [null] }),
        ),
        name: v.pipe(
          v.partial(v.object({})),
          v.description('An object representing the name of the channel.'),
          v.metadata({ examples: [null] }),
        ),
        webhookUrl: v.pipe(
          v.partial(v.object({})),
          v.description(
            'An object representing the URL for the webhook associated with the channel.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicChannelIntegrationChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConversationsCustomChannels202609ChannelIdChannelAccountStagingTokensAccountToken:
    t.procedure
      .input(
        v.object({
          accountToken: v.pipe(v.string(), v.metadata({ examples: [null] })),
          channelId: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
          accountName: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A string representing the name of the account associated with the staging token.',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
          deliveryIdentifier: v.optional(PublicDeliveryIdentifierSchema),
        }),
      )
      .output(PublicChannelAccountStagingTokenSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getConversationsCustomChannels202609ChannelIdChannelAccounts: t.procedure
    .input(
      v.object({
        channelId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        archived: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [null] }))),
        defaultPageLength: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
        deliveryIdentifierType: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.picklist([
                  'HS_EMAIL_ADDRESS',
                  'HS_PHONE_NUMBER',
                  'HS_SHORT_CODE',
                  'CHANNEL_SPECIFIC_OPAQUE_ID',
                ]),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        deliveryIdentifierValue: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(CollectionResponseWithTotalPublicChannelAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsCustomChannels202609ChannelIdChannelAccounts: t.procedure
    .input(
      v.object({
        channelId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        authorized: v.pipe(
          v.boolean(),
          v.description('A boolean indicating whether the channel account is authorized.'),
          v.metadata({ examples: [null] }),
        ),
        deliveryIdentifier: v.optional(PublicDeliveryIdentifierSchema),
        inboxId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier for the inbox associated with this channel account. It is a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the channel account. It is a string.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicChannelAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountId: t.procedure
    .input(
      v.object({
        channelAccountId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        channelId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
      }),
    )
    .output(PublicChannelAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountId: t.procedure
    .input(
      v.object({
        channelAccountId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        channelId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        authorized: v.optional(
          v.pipe(
            v.boolean(),
            v.description('A boolean indicating whether the channel account is authorized.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('A string representing the name of the channel account.'),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(PublicChannelAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsCustomChannels202609ChannelIdMessages: t.procedure
    .input(
      v.object({
        channelId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        associateWithContactId: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The ID of the contact with which this message should be associated.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        attachments: v.pipe(
          v.array(
            v.pipe(
              v.union([
                FileAttachmentSchema,
                LocationAttachmentSchema,
                ContactAttachmentSchema,
                UnsupportedContentAttachmentSchema,
                MessageHeaderAttachmentSchema,
                QuickRepliesAttachmentSchema,
                SocialMetadataIntegrationAttachmentSchema,
              ]),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description(
            'An array of attachments included with the message, which can be files, locations, contacts, or other supported types.',
          ),
          v.metadata({ examples: [null] }),
        ),
        channelAccountId: v.pipe(
          v.string(),
          v.description('The ID of the channel account through which the message is sent.'),
          v.metadata({ examples: [null] }),
        ),
        inReplyToId: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the message this message is replying to.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        integrationIdempotencyId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique identifier to ensure idempotency of the message within the integration.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        integrationThreadId: v.optional(
          v.pipe(
            v.string(),
            v.description('A unique identifier for the thread within the integration.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        messageDirection: v.pipe(
          v.picklist(['INCOMING', 'OUTGOING']),
          v.description(
            "The direction of the message, indicating whether it is 'INCOMING' or 'OUTGOING'.",
          ),
          v.metadata({ examples: [null] }),
        ),
        preResolvedContacts: v.optional(PreResolvedContactsSchema),
        recipients: v.pipe(
          v.array(ChannelIntegrationParticipantSchema),
          v.description('An array of participants representing the recipients of the message.'),
          v.metadata({ examples: [null] }),
        ),
        richText: v.optional(
          v.pipe(
            v.string(),
            v.description('The rich text content of the message, allowing for formatting.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        senders: v.pipe(
          v.array(ChannelIntegrationParticipantSchema),
          v.description('An array of participants representing the senders of the message.'),
          v.metadata({ examples: [null] }),
        ),
        text: v.pipe(
          v.string(),
          v.description('The plain text content of the message.'),
          v.metadata({ examples: [null] }),
        ),
        timestamp: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when the message was created, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicConversationsMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsCustomChannels202609ChannelIdMessagesMessageId: t.procedure
    .input(
      v.object({
        channelId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        messageId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(PublicConversationsMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConversationsCustomChannels202609ChannelIdMessagesMessageId: t.procedure
    .input(
      v.object({
        channelId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        messageId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        errorMessage: v.optional(
          v.pipe(
            v.string(),
            v.description('A string containing an error message, if applicable.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        statusType: v.pipe(
          v.picklist(['FAILED', 'READ', 'SENT']),
          v.description('Valid status are SENT, FAILED, and READ'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicConversationsMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
