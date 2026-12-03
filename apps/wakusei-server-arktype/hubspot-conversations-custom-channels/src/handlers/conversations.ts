import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getConversationsCustomChannels202609 = os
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
    type({
      'after?': type('string'),
      'defaultPageLength?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(CollectionResponseWithTotalPublicChannelIntegrationChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsCustomChannels202609 = os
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
  .output(PublicChannelIntegrationChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsCustomChannels202609ChannelId = os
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
    type({
      channelId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(PublicChannelIntegrationChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsCustomChannels202609ChannelId = os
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
    type({
      channelId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConversationsCustomChannels202609ChannelId = os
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
    type({
      channelId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      capabilities: type({ '[string]': type({}) }).describe(
        'An object that defines the capabilities of the channel. This can include various properties that describe what the channel can do.',
      ),
      channelAccountConnectionRedirectUrl: type({}).describe(
        'An object representing the URL used to redirect for channel account connection.',
      ),
      channelDescription: type({}).describe('An object containing the description of the channel.'),
      channelLogoUrl: type({}).describe("An object representing the URL of the channel's logo."),
      name: type({}).describe('An object representing the name of the channel.'),
      webhookUrl: type({}).describe(
        'An object representing the URL for the webhook associated with the channel.',
      ),
    }),
  )
  .output(PublicChannelIntegrationChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConversationsCustomChannels202609ChannelIdChannelAccountStagingTokensAccountToken =
  os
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
      type({
        accountToken: type('string'),
        channelId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'accountName?': type('string').describe(
          'A string representing the name of the account associated with the staging token.',
        ),
        'deliveryIdentifier?': PublicDeliveryIdentifierSchema,
      }),
    )
    .output(PublicChannelAccountStagingTokenSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsCustomChannels202609ChannelIdChannelAccounts = os
  .route({
    method: 'GET',
    path: '/conversations/custom-channels/2026-09/{channelId}/channel-accounts',
    tags: ['Channel accounts'],
    summary: 'Get accounts for a channel',
    description: 'Retrieve a list of accounts for a custom channel.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      channelId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': type('string'),
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'defaultPageLength?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'deliveryIdentifierType?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'HS_EMAIL_ADDRESS' | 'HS_PHONE_NUMBER' | 'HS_SHORT_CODE' | 'CHANNEL_SPECIFIC_OPAQUE_ID'",
        ).array(),
      ),
      'deliveryIdentifierValue?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(CollectionResponseWithTotalPublicChannelAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsCustomChannels202609ChannelIdChannelAccounts = os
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
    type({
      channelId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      authorized: type('boolean').describe(
        'A boolean indicating whether the channel account is authorized.',
      ),
      'deliveryIdentifier?': PublicDeliveryIdentifierSchema,
      inboxId: type('string').describe(
        'The unique identifier for the inbox associated with this channel account. It is a string.',
      ),
      name: type('string').describe('The name of the channel account. It is a string.'),
    }),
  )
  .output(PublicChannelAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountId = os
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
    type({
      channelAccountId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      channelId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(PublicChannelAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountId = os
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
    type({
      channelAccountId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      channelId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'authorized?': type('boolean').describe(
        'A boolean indicating whether the channel account is authorized.',
      ),
      'name?': type('string').describe('A string representing the name of the channel account.'),
    }),
  )
  .output(PublicChannelAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsCustomChannels202609ChannelIdMessages = os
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
    type({
      channelId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'associateWithContactId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The ID of the contact with which this message should be associated.'),
      attachments: type(
        type(
          type(
            type(
              type(
                type(type(FileAttachmentSchema).or(LocationAttachmentSchema)).or(
                  ContactAttachmentSchema,
                ),
              ).or(UnsupportedContentAttachmentSchema),
            ).or(MessageHeaderAttachmentSchema),
          ).or(QuickRepliesAttachmentSchema),
        ).or(SocialMetadataIntegrationAttachmentSchema),
      )
        .array()
        .describe(
          'An array of attachments included with the message, which can be files, locations, contacts, or other supported types.',
        ),
      channelAccountId: type('string').describe(
        'The ID of the channel account through which the message is sent.',
      ),
      'inReplyToId?': type('string').describe('The ID of the message this message is replying to.'),
      'integrationIdempotencyId?': type('string').describe(
        'A unique identifier to ensure idempotency of the message within the integration.',
      ),
      'integrationThreadId?': type('string').describe(
        'A unique identifier for the thread within the integration.',
      ),
      messageDirection: type("'INCOMING' | 'OUTGOING'").describe(
        "The direction of the message, indicating whether it is 'INCOMING' or 'OUTGOING'.",
      ),
      'preResolvedContacts?': PreResolvedContactsSchema,
      recipients: type(ChannelIntegrationParticipantSchema)
        .array()
        .describe('An array of participants representing the recipients of the message.'),
      'richText?': type('string').describe(
        'The rich text content of the message, allowing for formatting.',
      ),
      senders: type(ChannelIntegrationParticipantSchema)
        .array()
        .describe('An array of participants representing the senders of the message.'),
      text: type('string').describe('The plain text content of the message.'),
      timestamp: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time when the message was created, in ISO 8601 format.'),
    }),
  )
  .output(PublicConversationsMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsCustomChannels202609ChannelIdMessagesMessageId = os
  .route({
    method: 'GET',
    path: '/conversations/custom-channels/2026-09/{channelId}/messages/{messageId}',
    tags: ['Messages'],
    summary: 'Get a message',
    description: 'Get the details for a specific message sent over a custom channel',
    successDescription: 'successful operation',
  })
  .input(
    type({
      channelId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      messageId: type('string'),
    }),
  )
  .output(PublicConversationsMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConversationsCustomChannels202609ChannelIdMessagesMessageId = os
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
    type({
      channelId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      messageId: type('string'),
      'errorMessage?': type('string').describe(
        'A string containing an error message, if applicable.',
      ),
      statusType: type("'FAILED' | 'READ' | 'SENT'").describe(
        'Valid status are SENT, FAILED, and READ',
      ),
    }),
  )
  .output(PublicConversationsMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
