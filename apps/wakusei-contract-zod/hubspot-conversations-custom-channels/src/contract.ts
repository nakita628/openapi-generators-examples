import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getConversationsCustomChannels202609: oc
    .route({
      method: 'GET',
      path: '/conversations/custom-channels/2026-09',
      tags: ['Basic'],
      summary: 'List Channels',
      description:
        'Retrieve a list of custom conversation channels for the specified version. This endpoint allows you to paginate through the results and sort them according to your preferences.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        defaultPageLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseWithTotalPublicChannelIntegrationChannelSchema),
  postConversationsCustomChannels202609: oc
    .route({
      method: 'POST',
      path: '/conversations/custom-channels/2026-09',
      tags: ['Basic'],
      summary: 'Create',
      description:
        'Create a new custom channel integration in your HubSpot account. This endpoint allows you to define the capabilities and properties of the custom channel, such as its name, description, and webhook URL. The request must include a JSON body with the necessary details for the new channel integration.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(PublicChannelIntegrationChannelCreateSchema)
    .output(PublicChannelIntegrationChannelSchema),
  getConversationsCustomChannels202609ChannelId: oc
    .route({
      method: 'GET',
      path: '/conversations/custom-channels/2026-09/{channelId}',
      tags: ['Channels'],
      summary: 'Get a custom channel',
      description:
        "Retrieve the details about a custom channel. This API allows you to see a custom channel's current capabilties and other configuration metadata",
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        channelId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    )
    .output(PublicChannelIntegrationChannelSchema),
  deleteConversationsCustomChannels202609ChannelId: oc
    .route({
      method: 'DELETE',
      path: '/conversations/custom-channels/2026-09/{channelId}',
      tags: ['Channels'],
      summary: 'Archive a custom channel',
      description: 'Archive an existing registered custom channel',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      z.object({
        channelId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
  patchConversationsCustomChannels202609ChannelId: oc
    .route({
      method: 'PATCH',
      path: '/conversations/custom-channels/2026-09/{channelId}',
      tags: ['Channels'],
      summary: 'Update a custom channel',
      description:
        "Update the capabilities for an existing. You can also use it to update the channel's webhookUri and its channelAccountConnectionRedirectUrl.",
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        channelId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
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
    .output(PublicChannelIntegrationChannelSchema),
  patchConversationsCustomChannels202609ChannelIdChannelAccountStagingTokensAccountToken: oc
    .route({
      method: 'PATCH',
      path: '/conversations/custom-channels/2026-09/{channelId}/channel-account-staging-tokens/{accountToken}',
      tags: ['Channel accounts'],
      summary: 'Update a channel account staging token',
      description:
        "Update a channel account staging token's account name and delivery identifier. This information will be applied to the channel account created from this staging token. This is used for public apps.",
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        accountToken: z.string().meta({ examples: [null] }),
        channelId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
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
    .output(PublicChannelAccountStagingTokenSchema),
  getConversationsCustomChannels202609ChannelIdChannelAccounts: oc
    .route({
      method: 'GET',
      path: '/conversations/custom-channels/2026-09/{channelId}/channel-accounts',
      tags: ['Channel accounts'],
      summary: 'Get accounts for a channel',
      description: 'Retrieve a list of accounts for a custom channel.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        channelId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        defaultPageLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        deliveryIdentifierType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .enum([
                  'HS_EMAIL_ADDRESS',
                  'HS_PHONE_NUMBER',
                  'HS_SHORT_CODE',
                  'CHANNEL_SPECIFIC_OPAQUE_ID',
                ])
                .meta({ examples: [null] }),
            ),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        deliveryIdentifierValue: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseWithTotalPublicChannelAccountSchema),
  postConversationsCustomChannels202609ChannelIdChannelAccounts: oc
    .route({
      method: 'POST',
      path: '/conversations/custom-channels/2026-09/{channelId}/channel-accounts',
      tags: ['Channel accounts'],
      summary: 'Create a channel account',
      description:
        'Create a new account for a channel. Multiple accounts can communicate over a single channel using different delivery identifiers.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        channelId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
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
    .output(PublicChannelAccountSchema),
  getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountId: oc
    .route({
      method: 'GET',
      path: '/conversations/custom-channels/2026-09/{channelId}/channel-accounts/{channelAccountId}',
      tags: ['Channels'],
      summary: 'Get a channel account by id',
      description:
        'Retrieve the details for a specific channel account. This contains all the metadata about your channel account, including its channel, associated inbox id, and delivery identifier information.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        channelAccountId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
        channelId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PublicChannelAccountSchema),
  patchConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountId: oc
    .route({
      method: 'PATCH',
      path: '/conversations/custom-channels/2026-09/{channelId}/channel-accounts/{channelAccountId}',
      tags: ['Channel accounts'],
      summary: 'Update a channel account',
      description:
        "This API is used to update the name of the channel account and it's isAuthorized status. Setting to isAuthorized flag to False disables the channel account.",
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        channelAccountId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
        channelId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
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
    .output(PublicChannelAccountSchema),
  postConversationsCustomChannels202609ChannelIdMessages: oc
    .route({
      method: 'POST',
      path: '/conversations/custom-channels/2026-09/{channelId}/messages',
      tags: ['Messages'],
      summary: 'Publish a message',
      description: 'Publish a message over your custom channel',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        channelId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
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
    .output(PublicConversationsMessageSchema),
  getConversationsCustomChannels202609ChannelIdMessagesMessageId: oc
    .route({
      method: 'GET',
      path: '/conversations/custom-channels/2026-09/{channelId}/messages/{messageId}',
      tags: ['Messages'],
      summary: 'Get a message',
      description: 'Get the details for a specific message sent over a custom channel',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        channelId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        messageId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(PublicConversationsMessageSchema),
  patchConversationsCustomChannels202609ChannelIdMessagesMessageId: oc
    .route({
      method: 'PATCH',
      path: '/conversations/custom-channels/2026-09/{channelId}/messages/{messageId}',
      tags: ['Messages'],
      summary: 'Update a message ',
      description:
        "Update a message's status to indicate if it was successfully sent, failed to send, or was read. For failed messages, this can also include the error message for the failure.",
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        channelId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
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
    .output(PublicConversationsMessageSchema),
}
