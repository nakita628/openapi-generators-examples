import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  LogListSchema,
  MessageListSchema,
  MessageSchema,
  ProviderListSchema,
  ProviderSchema,
  SubscriberListSchema,
  SubscriberSchema,
  TargetListSchema,
  TopicListSchema,
  TopicSchema,
} from '../components'

export const getMessagingMessages = os
  .route({
    method: 'GET',
    path: '/messaging/messages',
    tags: ['messaging'],
    summary: 'List messages',
    description: 'Get a list of all messages from the current Appwrite project.',
    successDescription: 'Message list',
  })
  .input(
    v.object({
      queries: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      ),
      search: v.optional(v.optional(v.string(), '')),
    }),
  )
  .output(MessageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagingMessagesEmail = os
  .route({
    method: 'POST',
    path: '/messaging/messages/email',
    tags: ['messaging'],
    summary: 'Create email',
    description: 'Create a new email message.',
    successStatus: 201,
    successDescription: 'Message',
  })
  .input(
    v.object({
      messageId: v.pipe(
        v.string(),
        v.description(
          "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      subject: v.pipe(v.string(), v.description('Email Subject.')),
      content: v.pipe(v.string(), v.description('Email Content.')),
      topics: v.optional(v.pipe(v.array(v.string()), v.description('List of Topic IDs.'))),
      users: v.optional(v.pipe(v.array(v.string()), v.description('List of User IDs.'))),
      targets: v.optional(v.pipe(v.array(v.string()), v.description('List of Targets IDs.'))),
      cc: v.optional(
        v.pipe(v.array(v.string()), v.description('Array of target IDs to be added as CC.')),
      ),
      bcc: v.optional(
        v.pipe(v.array(v.string()), v.description('Array of target IDs to be added as BCC.')),
      ),
      attachments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
          ),
        ),
      ),
      draft: v.optional(v.pipe(v.boolean(), v.description('Is message a draft'))),
      html: v.optional(v.pipe(v.boolean(), v.description('Is content of type HTML'))),
      scheduledAt: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
          ),
        ),
      ),
    }),
  )
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMessagingMessagesEmailMessageId = os
  .route({
    method: 'PATCH',
    path: '/messaging/messages/email/{messageId}',
    tags: ['messaging'],
    summary: 'Update email',
    description:
      'Update an email message by its unique ID. This endpoint only works on messages that are in draft status. Messages that are already processing, sent, or failed cannot be updated.\n',
    successDescription: 'Message',
  })
  .input(
    v.object({
      messageId: v.string(),
      topics: v.optional(v.pipe(v.array(v.string()), v.description('List of Topic IDs.'))),
      users: v.optional(v.pipe(v.array(v.string()), v.description('List of User IDs.'))),
      targets: v.optional(v.pipe(v.array(v.string()), v.description('List of Targets IDs.'))),
      subject: v.optional(v.pipe(v.string(), v.description('Email Subject.'))),
      content: v.optional(v.pipe(v.string(), v.description('Email Content.'))),
      draft: v.optional(v.pipe(v.boolean(), v.description('Is message a draft'))),
      html: v.optional(v.pipe(v.boolean(), v.description('Is content of type HTML'))),
      cc: v.optional(
        v.pipe(v.array(v.string()), v.description('Array of target IDs to be added as CC.')),
      ),
      bcc: v.optional(
        v.pipe(v.array(v.string()), v.description('Array of target IDs to be added as BCC.')),
      ),
      scheduledAt: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
          ),
        ),
      ),
      attachments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
          ),
        ),
      ),
    }),
  )
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagingMessagesPush = os
  .route({
    method: 'POST',
    path: '/messaging/messages/push',
    tags: ['messaging'],
    summary: 'Create push notification',
    description: 'Create a new push notification.',
    successStatus: 201,
    successDescription: 'Message',
  })
  .input(
    v.object({
      messageId: v.pipe(
        v.string(),
        v.description(
          "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      title: v.optional(v.pipe(v.string(), v.description('Title for push notification.'))),
      body: v.optional(v.pipe(v.string(), v.description('Body for push notification.'))),
      topics: v.optional(v.pipe(v.array(v.string()), v.description('List of Topic IDs.'))),
      users: v.optional(v.pipe(v.array(v.string()), v.description('List of User IDs.'))),
      targets: v.optional(v.pipe(v.array(v.string()), v.description('List of Targets IDs.'))),
      data: v.optional(
        v.pipe(
          v.object({}),
          v.description('Additional key-value pair data for push notification.'),
        ),
      ),
      action: v.optional(v.pipe(v.string(), v.description('Action for push notification.'))),
      image: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
          ),
        ),
      ),
      icon: v.optional(
        v.pipe(
          v.string(),
          v.description('Icon for push notification. Available only for Android and Web Platform.'),
        ),
      ),
      sound: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Sound for push notification. Available only for Android and iOS Platform.',
          ),
        ),
      ),
      color: v.optional(
        v.pipe(
          v.string(),
          v.description('Color for push notification. Available only for Android Platform.'),
        ),
      ),
      tag: v.optional(
        v.pipe(
          v.string(),
          v.description('Tag for push notification. Available only for Android Platform.'),
        ),
      ),
      badge: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Badge for push notification. Available only for iOS Platform.'),
        ),
      ),
      draft: v.optional(v.pipe(v.boolean(), v.description('Is message a draft'))),
      scheduledAt: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
          ),
        ),
      ),
      contentAvailable: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
          ),
        ),
      ),
      critical: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
          ),
        ),
      ),
      priority: v.optional(
        v.pipe(
          v.picklist(['normal', 'high']),
          v.description(
            'Set the notification priority. "normal" will consider device state and may not deliver notifications immediately. "high" will always attempt to immediately deliver the notification.',
          ),
        ),
      ),
    }),
  )
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMessagingMessagesPushMessageId = os
  .route({
    method: 'PATCH',
    path: '/messaging/messages/push/{messageId}',
    tags: ['messaging'],
    summary: 'Update push notification',
    description:
      'Update a push notification by its unique ID. This endpoint only works on messages that are in draft status. Messages that are already processing, sent, or failed cannot be updated.\n',
    successDescription: 'Message',
  })
  .input(
    v.object({
      messageId: v.string(),
      topics: v.optional(v.pipe(v.array(v.string()), v.description('List of Topic IDs.'))),
      users: v.optional(v.pipe(v.array(v.string()), v.description('List of User IDs.'))),
      targets: v.optional(v.pipe(v.array(v.string()), v.description('List of Targets IDs.'))),
      title: v.optional(v.pipe(v.string(), v.description('Title for push notification.'))),
      body: v.optional(v.pipe(v.string(), v.description('Body for push notification.'))),
      data: v.optional(
        v.pipe(v.object({}), v.description('Additional Data for push notification.')),
      ),
      action: v.optional(v.pipe(v.string(), v.description('Action for push notification.'))),
      image: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
          ),
        ),
      ),
      icon: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Icon for push notification. Available only for Android and Web platforms.',
          ),
        ),
      ),
      sound: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Sound for push notification. Available only for Android and iOS platforms.',
          ),
        ),
      ),
      color: v.optional(
        v.pipe(
          v.string(),
          v.description('Color for push notification. Available only for Android platforms.'),
        ),
      ),
      tag: v.optional(
        v.pipe(
          v.string(),
          v.description('Tag for push notification. Available only for Android platforms.'),
        ),
      ),
      badge: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Badge for push notification. Available only for iOS platforms.'),
        ),
      ),
      draft: v.optional(v.pipe(v.boolean(), v.description('Is message a draft'))),
      scheduledAt: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
          ),
        ),
      ),
      contentAvailable: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
          ),
        ),
      ),
      critical: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
          ),
        ),
      ),
      priority: v.optional(
        v.pipe(
          v.picklist(['normal', 'high']),
          v.description(
            'Set the notification priority. "normal" will consider device battery state and may send notifications later. "high" will always attempt to immediately deliver the notification.',
          ),
        ),
      ),
    }),
  )
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagingMessagesSms = os
  .route({
    method: 'POST',
    path: '/messaging/messages/sms',
    tags: ['messaging'],
    summary: 'Create SMS',
    description: 'Create a new SMS message.',
    successStatus: 201,
    successDescription: 'Message',
  })
  .input(
    v.object({
      messageId: v.pipe(
        v.string(),
        v.description(
          "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      content: v.pipe(v.string(), v.description('SMS Content.')),
      topics: v.optional(v.pipe(v.array(v.string()), v.description('List of Topic IDs.'))),
      users: v.optional(v.pipe(v.array(v.string()), v.description('List of User IDs.'))),
      targets: v.optional(v.pipe(v.array(v.string()), v.description('List of Targets IDs.'))),
      draft: v.optional(v.pipe(v.boolean(), v.description('Is message a draft'))),
      scheduledAt: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
          ),
        ),
      ),
    }),
  )
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMessagingMessagesSmsMessageId = os
  .route({
    method: 'PATCH',
    path: '/messaging/messages/sms/{messageId}',
    tags: ['messaging'],
    summary: 'Update SMS',
    description:
      'Update an SMS message by its unique ID. This endpoint only works on messages that are in draft status. Messages that are already processing, sent, or failed cannot be updated.\n',
    successDescription: 'Message',
  })
  .input(
    v.object({
      messageId: v.string(),
      topics: v.optional(v.pipe(v.array(v.string()), v.description('List of Topic IDs.'))),
      users: v.optional(v.pipe(v.array(v.string()), v.description('List of User IDs.'))),
      targets: v.optional(v.pipe(v.array(v.string()), v.description('List of Targets IDs.'))),
      content: v.optional(v.pipe(v.string(), v.description('Email Content.'))),
      draft: v.optional(v.pipe(v.boolean(), v.description('Is message a draft'))),
      scheduledAt: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
          ),
        ),
      ),
    }),
  )
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagingMessagesMessageId = os
  .route({
    method: 'GET',
    path: '/messaging/messages/{messageId}',
    tags: ['messaging'],
    summary: 'Get message',
    description: 'Get a message by its unique ID.\n',
    successDescription: 'Message',
  })
  .input(v.object({ messageId: v.string() }))
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMessagingMessagesMessageId = os
  .route({
    method: 'DELETE',
    path: '/messaging/messages/{messageId}',
    tags: ['messaging'],
    summary: 'Delete message',
    description:
      'Delete a message. If the message is not a draft or scheduled, but has been sent, this will not recall the message.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ messageId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagingMessagesMessageIdLogs = os
  .route({
    method: 'GET',
    path: '/messaging/messages/{messageId}/logs',
    tags: ['messaging'],
    summary: 'List message logs',
    description: 'Get the message activity logs listed by its unique ID.',
    successDescription: 'Logs List',
  })
  .input(
    v.object({
      messageId: v.string(),
      queries: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      ),
    }),
  )
  .output(LogListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagingMessagesMessageIdTargets = os
  .route({
    method: 'GET',
    path: '/messaging/messages/{messageId}/targets',
    tags: ['messaging'],
    summary: 'List message targets',
    description: 'Get a list of the targets associated with a message.',
    successDescription: 'Target list',
  })
  .input(
    v.object({
      messageId: v.string(),
      queries: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      ),
    }),
  )
  .output(TargetListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagingProviders = os
  .route({
    method: 'GET',
    path: '/messaging/providers',
    tags: ['messaging'],
    summary: 'List providers',
    description: 'Get a list of all providers from the current Appwrite project.',
    successDescription: 'Provider list',
  })
  .input(
    v.object({
      queries: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      ),
      search: v.optional(v.optional(v.string(), '')),
    }),
  )
  .output(ProviderListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagingProvidersApns = os
  .route({
    method: 'POST',
    path: '/messaging/providers/apns',
    tags: ['messaging'],
    summary: 'Create APNS provider',
    description: 'Create a new Apple Push Notification service provider.',
    successStatus: 201,
    successDescription: 'Provider',
  })
  .input(
    v.object({
      providerId: v.pipe(
        v.string(),
        v.description(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      name: v.pipe(v.string(), v.description('Provider name.')),
      authKey: v.optional(v.pipe(v.string(), v.description('APNS authentication key.'))),
      authKeyId: v.optional(v.pipe(v.string(), v.description('APNS authentication key ID.'))),
      teamId: v.optional(v.pipe(v.string(), v.description('APNS team ID.'))),
      bundleId: v.optional(v.pipe(v.string(), v.description('APNS bundle ID.'))),
      sandbox: v.optional(v.pipe(v.boolean(), v.description('Use APNS sandbox environment.'))),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMessagingProvidersApnsProviderId = os
  .route({
    method: 'PATCH',
    path: '/messaging/providers/apns/{providerId}',
    tags: ['messaging'],
    summary: 'Update APNS provider',
    description: 'Update a Apple Push Notification service provider by its unique ID.',
    successDescription: 'Provider',
  })
  .input(
    v.object({
      providerId: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('Provider name.'))),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      authKey: v.optional(v.pipe(v.string(), v.description('APNS authentication key.'))),
      authKeyId: v.optional(v.pipe(v.string(), v.description('APNS authentication key ID.'))),
      teamId: v.optional(v.pipe(v.string(), v.description('APNS team ID.'))),
      bundleId: v.optional(v.pipe(v.string(), v.description('APNS bundle ID.'))),
      sandbox: v.optional(v.pipe(v.boolean(), v.description('Use APNS sandbox environment.'))),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagingProvidersFcm = os
  .route({
    method: 'POST',
    path: '/messaging/providers/fcm',
    tags: ['messaging'],
    summary: 'Create FCM provider',
    description: 'Create a new Firebase Cloud Messaging provider.',
    successStatus: 201,
    successDescription: 'Provider',
  })
  .input(
    v.object({
      providerId: v.pipe(
        v.string(),
        v.description(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      name: v.pipe(v.string(), v.description('Provider name.')),
      serviceAccountJSON: v.optional(
        v.pipe(v.object({}), v.description('FCM service account JSON.')),
      ),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMessagingProvidersFcmProviderId = os
  .route({
    method: 'PATCH',
    path: '/messaging/providers/fcm/{providerId}',
    tags: ['messaging'],
    summary: 'Update FCM provider',
    description: 'Update a Firebase Cloud Messaging provider by its unique ID.',
    successDescription: 'Provider',
  })
  .input(
    v.object({
      providerId: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('Provider name.'))),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      serviceAccountJSON: v.optional(
        v.pipe(v.object({}), v.description('FCM service account JSON.')),
      ),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagingProvidersMailgun = os
  .route({
    method: 'POST',
    path: '/messaging/providers/mailgun',
    tags: ['messaging'],
    summary: 'Create Mailgun provider',
    description: 'Create a new Mailgun provider.',
    successStatus: 201,
    successDescription: 'Provider',
  })
  .input(
    v.object({
      providerId: v.pipe(
        v.string(),
        v.description(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      name: v.pipe(v.string(), v.description('Provider name.')),
      apiKey: v.optional(v.pipe(v.string(), v.description('Mailgun API Key.'))),
      domain: v.optional(v.pipe(v.string(), v.description('Mailgun Domain.'))),
      isEuRegion: v.optional(v.pipe(v.boolean(), v.description('Set as EU region.'))),
      fromName: v.optional(v.pipe(v.string(), v.description('Sender Name.'))),
      fromEmail: v.optional(v.pipe(v.string(), v.description('Sender email address.'))),
      replyToName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Name set in the reply to field for the mail. Default value is sender name. Reply to name must have reply to email as well.',
          ),
        ),
      ),
      replyToEmail: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Email set in the reply to field for the mail. Default value is sender email. Reply to email must have reply to name as well.',
          ),
        ),
      ),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMessagingProvidersMailgunProviderId = os
  .route({
    method: 'PATCH',
    path: '/messaging/providers/mailgun/{providerId}',
    tags: ['messaging'],
    summary: 'Update Mailgun provider',
    description: 'Update a Mailgun provider by its unique ID.',
    successDescription: 'Provider',
  })
  .input(
    v.object({
      providerId: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('Provider name.'))),
      apiKey: v.optional(v.pipe(v.string(), v.description('Mailgun API Key.'))),
      domain: v.optional(v.pipe(v.string(), v.description('Mailgun Domain.'))),
      isEuRegion: v.optional(v.pipe(v.boolean(), v.description('Set as EU region.'))),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      fromName: v.optional(v.pipe(v.string(), v.description('Sender Name.'))),
      fromEmail: v.optional(v.pipe(v.string(), v.description('Sender email address.'))),
      replyToName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Name set in the reply to field for the mail. Default value is sender name.',
          ),
        ),
      ),
      replyToEmail: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Email set in the reply to field for the mail. Default value is sender email.',
          ),
        ),
      ),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagingProvidersMsg91 = os
  .route({
    method: 'POST',
    path: '/messaging/providers/msg91',
    tags: ['messaging'],
    summary: 'Create Msg91 provider',
    description: 'Create a new MSG91 provider.',
    successStatus: 201,
    successDescription: 'Provider',
  })
  .input(
    v.object({
      providerId: v.pipe(
        v.string(),
        v.description(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      name: v.pipe(v.string(), v.description('Provider name.')),
      templateId: v.optional(v.pipe(v.string(), v.description('Msg91 template ID'))),
      senderId: v.optional(v.pipe(v.string(), v.description('Msg91 sender ID.'))),
      authKey: v.optional(v.pipe(v.string(), v.description('Msg91 auth key.'))),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMessagingProvidersMsg91ProviderId = os
  .route({
    method: 'PATCH',
    path: '/messaging/providers/msg91/{providerId}',
    tags: ['messaging'],
    summary: 'Update Msg91 provider',
    description: 'Update a MSG91 provider by its unique ID.',
    successDescription: 'Provider',
  })
  .input(
    v.object({
      providerId: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('Provider name.'))),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      templateId: v.optional(v.pipe(v.string(), v.description('Msg91 template ID.'))),
      senderId: v.optional(v.pipe(v.string(), v.description('Msg91 sender ID.'))),
      authKey: v.optional(v.pipe(v.string(), v.description('Msg91 auth key.'))),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagingProvidersSendgrid = os
  .route({
    method: 'POST',
    path: '/messaging/providers/sendgrid',
    tags: ['messaging'],
    summary: 'Create Sendgrid provider',
    description: 'Create a new Sendgrid provider.',
    successStatus: 201,
    successDescription: 'Provider',
  })
  .input(
    v.object({
      providerId: v.pipe(
        v.string(),
        v.description(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      name: v.pipe(v.string(), v.description('Provider name.')),
      apiKey: v.optional(v.pipe(v.string(), v.description('Sendgrid API key.'))),
      fromName: v.optional(v.pipe(v.string(), v.description('Sender Name.'))),
      fromEmail: v.optional(v.pipe(v.string(), v.description('Sender email address.'))),
      replyToName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Name set in the reply to field for the mail. Default value is sender name.',
          ),
        ),
      ),
      replyToEmail: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Email set in the reply to field for the mail. Default value is sender email.',
          ),
        ),
      ),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMessagingProvidersSendgridProviderId = os
  .route({
    method: 'PATCH',
    path: '/messaging/providers/sendgrid/{providerId}',
    tags: ['messaging'],
    summary: 'Update Sendgrid provider',
    description: 'Update a Sendgrid provider by its unique ID.',
    successDescription: 'Provider',
  })
  .input(
    v.object({
      providerId: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('Provider name.'))),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      apiKey: v.optional(v.pipe(v.string(), v.description('Sendgrid API key.'))),
      fromName: v.optional(v.pipe(v.string(), v.description('Sender Name.'))),
      fromEmail: v.optional(v.pipe(v.string(), v.description('Sender email address.'))),
      replyToName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Name set in the Reply To field for the mail. Default value is Sender Name.',
          ),
        ),
      ),
      replyToEmail: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Email set in the Reply To field for the mail. Default value is Sender Email.',
          ),
        ),
      ),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagingProvidersSmtp = os
  .route({
    method: 'POST',
    path: '/messaging/providers/smtp',
    tags: ['messaging'],
    summary: 'Create SMTP provider',
    description: 'Create a new SMTP provider.',
    successStatus: 201,
    successDescription: 'Provider',
  })
  .input(
    v.object({
      providerId: v.pipe(
        v.string(),
        v.description(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      name: v.pipe(v.string(), v.description('Provider name.')),
      host: v.pipe(
        v.string(),
        v.description(
          'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
        ),
      ),
      port: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('The default SMTP server port.')),
      ),
      username: v.optional(v.pipe(v.string(), v.description('Authentication username.'))),
      password: v.optional(v.pipe(v.string(), v.description('Authentication password.'))),
      encryption: v.optional(
        v.pipe(
          v.picklist(['none', 'ssl', 'tls']),
          v.description("Encryption type. Can be omitted, 'ssl', or 'tls'"),
        ),
      ),
      autoTLS: v.optional(v.pipe(v.boolean(), v.description('Enable SMTP AutoTLS feature.'))),
      mailer: v.optional(
        v.pipe(v.string(), v.description('The value to use for the X-Mailer header.')),
      ),
      fromName: v.optional(v.pipe(v.string(), v.description('Sender Name.'))),
      fromEmail: v.optional(v.pipe(v.string(), v.description('Sender email address.'))),
      replyToName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Name set in the reply to field for the mail. Default value is sender name.',
          ),
        ),
      ),
      replyToEmail: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Email set in the reply to field for the mail. Default value is sender email.',
          ),
        ),
      ),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMessagingProvidersSmtpProviderId = os
  .route({
    method: 'PATCH',
    path: '/messaging/providers/smtp/{providerId}',
    tags: ['messaging'],
    summary: 'Update SMTP provider',
    description: 'Update a SMTP provider by its unique ID.',
    successDescription: 'Provider',
  })
  .input(
    v.object({
      providerId: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('Provider name.'))),
      host: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
          ),
        ),
      ),
      port: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('SMTP port.'))),
      username: v.optional(v.pipe(v.string(), v.description('Authentication username.'))),
      password: v.optional(v.pipe(v.string(), v.description('Authentication password.'))),
      encryption: v.optional(
        v.pipe(
          v.picklist(['none', 'ssl', 'tls']),
          v.description("Encryption type. Can be 'ssl' or 'tls'"),
        ),
      ),
      autoTLS: v.optional(v.pipe(v.boolean(), v.description('Enable SMTP AutoTLS feature.'))),
      mailer: v.optional(
        v.pipe(v.string(), v.description('The value to use for the X-Mailer header.')),
      ),
      fromName: v.optional(v.pipe(v.string(), v.description('Sender Name.'))),
      fromEmail: v.optional(v.pipe(v.string(), v.description('Sender email address.'))),
      replyToName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Name set in the Reply To field for the mail. Default value is Sender Name.',
          ),
        ),
      ),
      replyToEmail: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Email set in the Reply To field for the mail. Default value is Sender Email.',
          ),
        ),
      ),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagingProvidersTelesign = os
  .route({
    method: 'POST',
    path: '/messaging/providers/telesign',
    tags: ['messaging'],
    summary: 'Create Telesign provider',
    description: 'Create a new Telesign provider.',
    successStatus: 201,
    successDescription: 'Provider',
  })
  .input(
    v.object({
      providerId: v.pipe(
        v.string(),
        v.description(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      name: v.pipe(v.string(), v.description('Provider name.')),
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          ),
        ),
      ),
      customerId: v.optional(v.pipe(v.string(), v.description('Telesign customer ID.'))),
      apiKey: v.optional(v.pipe(v.string(), v.description('Telesign API key.'))),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMessagingProvidersTelesignProviderId = os
  .route({
    method: 'PATCH',
    path: '/messaging/providers/telesign/{providerId}',
    tags: ['messaging'],
    summary: 'Update Telesign provider',
    description: 'Update a Telesign provider by its unique ID.',
    successDescription: 'Provider',
  })
  .input(
    v.object({
      providerId: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('Provider name.'))),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      customerId: v.optional(v.pipe(v.string(), v.description('Telesign customer ID.'))),
      apiKey: v.optional(v.pipe(v.string(), v.description('Telesign API key.'))),
      from: v.optional(v.pipe(v.string(), v.description('Sender number.'))),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagingProvidersTextmagic = os
  .route({
    method: 'POST',
    path: '/messaging/providers/textmagic',
    tags: ['messaging'],
    summary: 'Create Textmagic provider',
    description: 'Create a new Textmagic provider.',
    successStatus: 201,
    successDescription: 'Provider',
  })
  .input(
    v.object({
      providerId: v.pipe(
        v.string(),
        v.description(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      name: v.pipe(v.string(), v.description('Provider name.')),
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          ),
        ),
      ),
      username: v.optional(v.pipe(v.string(), v.description('Textmagic username.'))),
      apiKey: v.optional(v.pipe(v.string(), v.description('Textmagic apiKey.'))),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMessagingProvidersTextmagicProviderId = os
  .route({
    method: 'PATCH',
    path: '/messaging/providers/textmagic/{providerId}',
    tags: ['messaging'],
    summary: 'Update Textmagic provider',
    description: 'Update a Textmagic provider by its unique ID.',
    successDescription: 'Provider',
  })
  .input(
    v.object({
      providerId: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('Provider name.'))),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      username: v.optional(v.pipe(v.string(), v.description('Textmagic username.'))),
      apiKey: v.optional(v.pipe(v.string(), v.description('Textmagic apiKey.'))),
      from: v.optional(v.pipe(v.string(), v.description('Sender number.'))),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagingProvidersTwilio = os
  .route({
    method: 'POST',
    path: '/messaging/providers/twilio',
    tags: ['messaging'],
    summary: 'Create Twilio provider',
    description: 'Create a new Twilio provider.',
    successStatus: 201,
    successDescription: 'Provider',
  })
  .input(
    v.object({
      providerId: v.pipe(
        v.string(),
        v.description(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      name: v.pipe(v.string(), v.description('Provider name.')),
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          ),
        ),
      ),
      accountSid: v.optional(v.pipe(v.string(), v.description('Twilio account secret ID.'))),
      authToken: v.optional(v.pipe(v.string(), v.description('Twilio authentication token.'))),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMessagingProvidersTwilioProviderId = os
  .route({
    method: 'PATCH',
    path: '/messaging/providers/twilio/{providerId}',
    tags: ['messaging'],
    summary: 'Update Twilio provider',
    description: 'Update a Twilio provider by its unique ID.',
    successDescription: 'Provider',
  })
  .input(
    v.object({
      providerId: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('Provider name.'))),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      accountSid: v.optional(v.pipe(v.string(), v.description('Twilio account secret ID.'))),
      authToken: v.optional(v.pipe(v.string(), v.description('Twilio authentication token.'))),
      from: v.optional(v.pipe(v.string(), v.description('Sender number.'))),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagingProvidersVonage = os
  .route({
    method: 'POST',
    path: '/messaging/providers/vonage',
    tags: ['messaging'],
    summary: 'Create Vonage provider',
    description: 'Create a new Vonage provider.',
    successStatus: 201,
    successDescription: 'Provider',
  })
  .input(
    v.object({
      providerId: v.pipe(
        v.string(),
        v.description(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      name: v.pipe(v.string(), v.description('Provider name.')),
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          ),
        ),
      ),
      apiKey: v.optional(v.pipe(v.string(), v.description('Vonage API key.'))),
      apiSecret: v.optional(v.pipe(v.string(), v.description('Vonage API secret.'))),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMessagingProvidersVonageProviderId = os
  .route({
    method: 'PATCH',
    path: '/messaging/providers/vonage/{providerId}',
    tags: ['messaging'],
    summary: 'Update Vonage provider',
    description: 'Update a Vonage provider by its unique ID.',
    successDescription: 'Provider',
  })
  .input(
    v.object({
      providerId: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('Provider name.'))),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      apiKey: v.optional(v.pipe(v.string(), v.description('Vonage API key.'))),
      apiSecret: v.optional(v.pipe(v.string(), v.description('Vonage API secret.'))),
      from: v.optional(v.pipe(v.string(), v.description('Sender number.'))),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagingProvidersProviderId = os
  .route({
    method: 'GET',
    path: '/messaging/providers/{providerId}',
    tags: ['messaging'],
    summary: 'Get provider',
    description: 'Get a provider by its unique ID.\n',
    successDescription: 'Provider',
  })
  .input(v.object({ providerId: v.string() }))
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMessagingProvidersProviderId = os
  .route({
    method: 'DELETE',
    path: '/messaging/providers/{providerId}',
    tags: ['messaging'],
    summary: 'Delete provider',
    description: 'Delete a provider by its unique ID.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ providerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagingProvidersProviderIdLogs = os
  .route({
    method: 'GET',
    path: '/messaging/providers/{providerId}/logs',
    tags: ['messaging'],
    summary: 'List provider logs',
    description: 'Get the provider activity logs listed by its unique ID.',
    successDescription: 'Logs List',
  })
  .input(
    v.object({
      providerId: v.string(),
      queries: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      ),
    }),
  )
  .output(LogListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagingSubscribersSubscriberIdLogs = os
  .route({
    method: 'GET',
    path: '/messaging/subscribers/{subscriberId}/logs',
    tags: ['messaging'],
    summary: 'List subscriber logs',
    description: 'Get the subscriber activity logs listed by its unique ID.',
    successDescription: 'Logs List',
  })
  .input(
    v.object({
      subscriberId: v.string(),
      queries: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      ),
    }),
  )
  .output(LogListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagingTopics = os
  .route({
    method: 'GET',
    path: '/messaging/topics',
    tags: ['messaging'],
    summary: 'List topics',
    description: 'Get a list of all topics from the current Appwrite project.',
    successDescription: 'Topic list',
  })
  .input(
    v.object({
      queries: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      ),
      search: v.optional(v.optional(v.string(), '')),
    }),
  )
  .output(TopicListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagingTopics = os
  .route({
    method: 'POST',
    path: '/messaging/topics',
    tags: ['messaging'],
    summary: 'Create topic',
    description: 'Create a new topic.',
    successStatus: 201,
    successDescription: 'Topic',
  })
  .input(
    v.object({
      topicId: v.pipe(
        v.string(),
        v.description('Topic ID. Choose a custom Topic ID or a new Topic ID.'),
      ),
      name: v.pipe(v.string(), v.description('Topic Name.')),
      subscribe: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
          ),
        ),
      ),
    }),
  )
  .output(TopicSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagingTopicsTopicId = os
  .route({
    method: 'GET',
    path: '/messaging/topics/{topicId}',
    tags: ['messaging'],
    summary: 'Get topic',
    description: 'Get a topic by its unique ID.\n',
    successDescription: 'Topic',
  })
  .input(v.object({ topicId: v.string() }))
  .output(TopicSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMessagingTopicsTopicId = os
  .route({
    method: 'DELETE',
    path: '/messaging/topics/{topicId}',
    tags: ['messaging'],
    summary: 'Delete topic',
    description: 'Delete a topic by its unique ID.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ topicId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMessagingTopicsTopicId = os
  .route({
    method: 'PATCH',
    path: '/messaging/topics/{topicId}',
    tags: ['messaging'],
    summary: 'Update topic',
    description: 'Update a topic by its unique ID.\n',
    successDescription: 'Topic',
  })
  .input(
    v.object({
      topicId: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('Topic Name.'))),
      subscribe: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
          ),
        ),
      ),
    }),
  )
  .output(TopicSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagingTopicsTopicIdLogs = os
  .route({
    method: 'GET',
    path: '/messaging/topics/{topicId}/logs',
    tags: ['messaging'],
    summary: 'List topic logs',
    description: 'Get the topic activity logs listed by its unique ID.',
    successDescription: 'Logs List',
  })
  .input(
    v.object({
      topicId: v.string(),
      queries: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      ),
    }),
  )
  .output(LogListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagingTopicsTopicIdSubscribers = os
  .route({
    method: 'GET',
    path: '/messaging/topics/{topicId}/subscribers',
    tags: ['messaging'],
    summary: 'List subscribers',
    description: 'Get a list of all subscribers from the current Appwrite project.',
    successDescription: 'Subscriber list',
  })
  .input(
    v.object({
      topicId: v.string(),
      queries: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      ),
      search: v.optional(v.optional(v.string(), '')),
    }),
  )
  .output(SubscriberListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagingTopicsTopicIdSubscribers = os
  .route({
    method: 'POST',
    path: '/messaging/topics/{topicId}/subscribers',
    tags: ['messaging'],
    summary: 'Create subscriber',
    description: 'Create a new subscriber.',
    successStatus: 201,
    successDescription: 'Subscriber',
  })
  .input(
    v.object({
      topicId: v.string(),
      subscriberId: v.pipe(
        v.string(),
        v.description('Subscriber ID. Choose a custom Subscriber ID or a new Subscriber ID.'),
      ),
      targetId: v.pipe(
        v.string(),
        v.description('Target ID. The target ID to link to the specified Topic ID.'),
      ),
    }),
  )
  .output(SubscriberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagingTopicsTopicIdSubscribersSubscriberId = os
  .route({
    method: 'GET',
    path: '/messaging/topics/{topicId}/subscribers/{subscriberId}',
    tags: ['messaging'],
    summary: 'Get subscriber',
    description: 'Get a subscriber by its unique ID.\n',
    successDescription: 'Subscriber',
  })
  .input(v.object({ topicId: v.string(), subscriberId: v.string() }))
  .output(SubscriberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMessagingTopicsTopicIdSubscribersSubscriberId = os
  .route({
    method: 'DELETE',
    path: '/messaging/topics/{topicId}/subscribers/{subscriberId}',
    tags: ['messaging'],
    summary: 'Delete subscriber',
    description: 'Delete a subscriber by its unique ID.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ topicId: v.string(), subscriberId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
