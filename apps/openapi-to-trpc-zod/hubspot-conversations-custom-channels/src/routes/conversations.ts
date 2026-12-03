import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        defaultPageLength: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
      }),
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
    .input(z.object({ channelId: z.int32().meta({ examples: [null] }) }))
    .output(PublicChannelIntegrationChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsCustomChannels202609ChannelId: t.procedure
    .input(z.object({ channelId: z.int32().meta({ examples: [null] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConversationsCustomChannels202609ChannelId: t.procedure
    .input(
      z.object({
        channelId: z.int32().meta({ examples: [null] }),
        capabilities: z
          .record(z.string(), z.object({}).meta({ examples: [null] }))
          .meta({
            description:
              'An object that defines the capabilities of the channel. This can include various properties that describe what the channel can do.',
            examples: [null],
          }),
        channelAccountConnectionRedirectUrl: z
          .object({})
          .meta({
            description:
              'An object representing the URL used to redirect for channel account connection.',
            examples: [null],
          }),
        channelDescription: z
          .object({})
          .meta({
            description: 'An object containing the description of the channel.',
            examples: [null],
          }),
        channelLogoUrl: z
          .object({})
          .meta({
            description: "An object representing the URL of the channel's logo.",
            examples: [null],
          }),
        name: z
          .object({})
          .meta({
            description: 'An object representing the name of the channel.',
            examples: [null],
          }),
        webhookUrl: z
          .object({})
          .meta({
            description:
              'An object representing the URL for the webhook associated with the channel.',
            examples: [null],
          }),
      }),
    )
    .output(PublicChannelIntegrationChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConversationsCustomChannels202609ChannelIdChannelAccountStagingTokensAccountToken:
    t.procedure
      .input(
        z.object({
          accountToken: z.string().meta({ examples: [null] }),
          channelId: z.int32().meta({ examples: [null] }),
          accountName: z
            .string()
            .meta({
              description:
                'A string representing the name of the account associated with the staging token.',
              examples: [null],
            })
            .exactOptional(),
          deliveryIdentifier: PublicDeliveryIdentifierSchema.exactOptional(),
        }),
      )
      .output(PublicChannelAccountStagingTokenSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getConversationsCustomChannels202609ChannelIdChannelAccounts: t.procedure
    .input(
      z.object({
        channelId: z.int32().meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        defaultPageLength: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        deliveryIdentifierType: z
          .array(
            z
              .enum([
                'HS_EMAIL_ADDRESS',
                'HS_PHONE_NUMBER',
                'HS_SHORT_CODE',
                'CHANNEL_SPECIFIC_OPAQUE_ID',
              ])
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        deliveryIdentifierValue: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseWithTotalPublicChannelAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsCustomChannels202609ChannelIdChannelAccounts: t.procedure
    .input(
      z.object({
        channelId: z.int32().meta({ examples: [null] }),
        authorized: z
          .boolean()
          .meta({
            description: 'A boolean indicating whether the channel account is authorized.',
            examples: [null],
          }),
        deliveryIdentifier: PublicDeliveryIdentifierSchema.exactOptional(),
        inboxId: z
          .string()
          .meta({
            description:
              'The unique identifier for the inbox associated with this channel account. It is a string.',
            examples: [null],
          }),
        name: z
          .string()
          .meta({
            description: 'The name of the channel account. It is a string.',
            examples: [null],
          }),
      }),
    )
    .output(PublicChannelAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountId: t.procedure
    .input(
      z.object({
        channelAccountId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        channelId: z.int32().meta({ examples: [null] }),
        archived: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PublicChannelAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountId: t.procedure
    .input(
      z.object({
        channelAccountId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        channelId: z.int32().meta({ examples: [null] }),
        authorized: z
          .boolean()
          .meta({
            description: 'A boolean indicating whether the channel account is authorized.',
            examples: [null],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'A string representing the name of the channel account.',
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(PublicChannelAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsCustomChannels202609ChannelIdMessages: t.procedure
    .input(
      z.object({
        channelId: z.int32().meta({ examples: [null] }),
        associateWithContactId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The ID of the contact with which this message should be associated.',
            examples: [null],
          })
          .exactOptional(),
        attachments: z
          .array(
            z
              .xor([
                FileAttachmentSchema,
                LocationAttachmentSchema,
                ContactAttachmentSchema,
                UnsupportedContentAttachmentSchema,
                MessageHeaderAttachmentSchema,
                QuickRepliesAttachmentSchema,
                SocialMetadataIntegrationAttachmentSchema,
              ])
              .meta({ examples: [null] }),
          )
          .meta({
            description:
              'An array of attachments included with the message, which can be files, locations, contacts, or other supported types.',
            examples: [null],
          }),
        channelAccountId: z
          .string()
          .meta({
            description: 'The ID of the channel account through which the message is sent.',
            examples: [null],
          }),
        inReplyToId: z
          .string()
          .meta({
            description: 'The ID of the message this message is replying to.',
            examples: [null],
          })
          .exactOptional(),
        integrationIdempotencyId: z
          .string()
          .meta({
            description:
              'A unique identifier to ensure idempotency of the message within the integration.',
            examples: [null],
          })
          .exactOptional(),
        integrationThreadId: z
          .string()
          .meta({
            description: 'A unique identifier for the thread within the integration.',
            examples: [null],
          })
          .exactOptional(),
        messageDirection: z
          .enum(['INCOMING', 'OUTGOING'])
          .meta({
            description:
              "The direction of the message, indicating whether it is 'INCOMING' or 'OUTGOING'.",
            examples: [null],
          }),
        preResolvedContacts: PreResolvedContactsSchema.exactOptional(),
        recipients: z
          .array(ChannelIntegrationParticipantSchema)
          .meta({
            description: 'An array of participants representing the recipients of the message.',
            examples: [null],
          }),
        richText: z
          .string()
          .meta({
            description: 'The rich text content of the message, allowing for formatting.',
            examples: [null],
          })
          .exactOptional(),
        senders: z
          .array(ChannelIntegrationParticipantSchema)
          .meta({
            description: 'An array of participants representing the senders of the message.',
            examples: [null],
          }),
        text: z
          .string()
          .meta({ description: 'The plain text content of the message.', examples: [null] }),
        timestamp: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time when the message was created, in ISO 8601 format.',
            examples: [null],
          }),
      }),
    )
    .output(PublicConversationsMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsCustomChannels202609ChannelIdMessagesMessageId: t.procedure
    .input(
      z.object({
        channelId: z.int32().meta({ examples: [null] }),
        messageId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(PublicConversationsMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConversationsCustomChannels202609ChannelIdMessagesMessageId: t.procedure
    .input(
      z.object({
        channelId: z.int32().meta({ examples: [null] }),
        messageId: z.string().meta({ examples: [null] }),
        errorMessage: z
          .string()
          .meta({
            description: 'A string containing an error message, if applicable.',
            examples: [null],
          })
          .exactOptional(),
        statusType: z
          .enum(['FAILED', 'READ', 'SENT'])
          .meta({ description: 'Valid status are SENT, FAILED, and READ', examples: [null] }),
      }),
    )
    .output(PublicConversationsMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
