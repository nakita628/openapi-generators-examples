import { oc } from '@orpc/contract'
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
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        defaultPageLength: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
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
      v.object({
        channelId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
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
      v.object({
        channelId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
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
      v.object({
        channelId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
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
      v.object({
        accountToken: v.pipe(v.string(), v.metadata({ examples: [null] })),
        channelId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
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
      v.object({
        channelId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        archived: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        defaultPageLength: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        deliveryIdentifierType: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        deliveryIdentifierValue: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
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
      v.object({
        channelId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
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
      v.object({
        channelAccountId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        channelId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        archived: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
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
      v.object({
        channelAccountId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        channelId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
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
      v.object({
        channelId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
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
      v.object({
        channelId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        messageId: v.pipe(v.string(), v.metadata({ examples: [null] })),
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
      v.object({
        channelId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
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
    .output(PublicConversationsMessageSchema),
}
