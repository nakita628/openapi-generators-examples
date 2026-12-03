import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      queries: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default([])
        .exactOptional(),
      search: z.string().default('').exactOptional(),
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
    z.object({
      messageId: z
        .string()
        .meta({
          description:
            "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
      subject: z.string().meta({ description: 'Email Subject.' }),
      content: z.string().meta({ description: 'Email Content.' }),
      topics: z.array(z.string()).meta({ description: 'List of Topic IDs.' }).exactOptional(),
      users: z.array(z.string()).meta({ description: 'List of User IDs.' }).exactOptional(),
      targets: z.array(z.string()).meta({ description: 'List of Targets IDs.' }).exactOptional(),
      cc: z
        .array(z.string())
        .meta({ description: 'Array of target IDs to be added as CC.' })
        .exactOptional(),
      bcc: z
        .array(z.string())
        .meta({ description: 'Array of target IDs to be added as BCC.' })
        .exactOptional(),
      attachments: z
        .array(z.string())
        .meta({
          description:
            'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
        })
        .exactOptional(),
      draft: z.boolean().meta({ description: 'Is message a draft' }).exactOptional(),
      html: z.boolean().meta({ description: 'Is content of type HTML' }).exactOptional(),
      scheduledAt: z
        .string()
        .meta({
          description:
            'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        })
        .exactOptional(),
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
    z.object({
      messageId: z.string(),
      topics: z.array(z.string()).meta({ description: 'List of Topic IDs.' }).exactOptional(),
      users: z.array(z.string()).meta({ description: 'List of User IDs.' }).exactOptional(),
      targets: z.array(z.string()).meta({ description: 'List of Targets IDs.' }).exactOptional(),
      subject: z.string().meta({ description: 'Email Subject.' }).exactOptional(),
      content: z.string().meta({ description: 'Email Content.' }).exactOptional(),
      draft: z.boolean().meta({ description: 'Is message a draft' }).exactOptional(),
      html: z.boolean().meta({ description: 'Is content of type HTML' }).exactOptional(),
      cc: z
        .array(z.string())
        .meta({ description: 'Array of target IDs to be added as CC.' })
        .exactOptional(),
      bcc: z
        .array(z.string())
        .meta({ description: 'Array of target IDs to be added as BCC.' })
        .exactOptional(),
      scheduledAt: z
        .string()
        .meta({
          description:
            'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        })
        .exactOptional(),
      attachments: z
        .array(z.string())
        .meta({
          description:
            'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
        })
        .exactOptional(),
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
    z.object({
      messageId: z
        .string()
        .meta({
          description:
            "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
      title: z.string().meta({ description: 'Title for push notification.' }).exactOptional(),
      body: z.string().meta({ description: 'Body for push notification.' }).exactOptional(),
      topics: z.array(z.string()).meta({ description: 'List of Topic IDs.' }).exactOptional(),
      users: z.array(z.string()).meta({ description: 'List of User IDs.' }).exactOptional(),
      targets: z.array(z.string()).meta({ description: 'List of Targets IDs.' }).exactOptional(),
      data: z
        .object({})
        .meta({ description: 'Additional key-value pair data for push notification.' })
        .exactOptional(),
      action: z.string().meta({ description: 'Action for push notification.' }).exactOptional(),
      image: z
        .string()
        .meta({
          description:
            'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
        })
        .exactOptional(),
      icon: z
        .string()
        .meta({
          description: 'Icon for push notification. Available only for Android and Web Platform.',
        })
        .exactOptional(),
      sound: z
        .string()
        .meta({
          description: 'Sound for push notification. Available only for Android and iOS Platform.',
        })
        .exactOptional(),
      color: z
        .string()
        .meta({ description: 'Color for push notification. Available only for Android Platform.' })
        .exactOptional(),
      tag: z
        .string()
        .meta({ description: 'Tag for push notification. Available only for Android Platform.' })
        .exactOptional(),
      badge: z
        .int()
        .meta({ description: 'Badge for push notification. Available only for iOS Platform.' })
        .exactOptional(),
      draft: z.boolean().meta({ description: 'Is message a draft' }).exactOptional(),
      scheduledAt: z
        .string()
        .meta({
          description:
            'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        })
        .exactOptional(),
      contentAvailable: z
        .boolean()
        .meta({
          description:
            'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
        })
        .exactOptional(),
      critical: z
        .boolean()
        .meta({
          description:
            'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
        })
        .exactOptional(),
      priority: z
        .enum(['normal', 'high'])
        .meta({
          description:
            'Set the notification priority. "normal" will consider device state and may not deliver notifications immediately. "high" will always attempt to immediately deliver the notification.',
        })
        .exactOptional(),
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
    z.object({
      messageId: z.string(),
      topics: z.array(z.string()).meta({ description: 'List of Topic IDs.' }).exactOptional(),
      users: z.array(z.string()).meta({ description: 'List of User IDs.' }).exactOptional(),
      targets: z.array(z.string()).meta({ description: 'List of Targets IDs.' }).exactOptional(),
      title: z.string().meta({ description: 'Title for push notification.' }).exactOptional(),
      body: z.string().meta({ description: 'Body for push notification.' }).exactOptional(),
      data: z
        .object({})
        .meta({ description: 'Additional Data for push notification.' })
        .exactOptional(),
      action: z.string().meta({ description: 'Action for push notification.' }).exactOptional(),
      image: z
        .string()
        .meta({
          description:
            'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
        })
        .exactOptional(),
      icon: z
        .string()
        .meta({
          description: 'Icon for push notification. Available only for Android and Web platforms.',
        })
        .exactOptional(),
      sound: z
        .string()
        .meta({
          description: 'Sound for push notification. Available only for Android and iOS platforms.',
        })
        .exactOptional(),
      color: z
        .string()
        .meta({ description: 'Color for push notification. Available only for Android platforms.' })
        .exactOptional(),
      tag: z
        .string()
        .meta({ description: 'Tag for push notification. Available only for Android platforms.' })
        .exactOptional(),
      badge: z
        .int()
        .meta({ description: 'Badge for push notification. Available only for iOS platforms.' })
        .exactOptional(),
      draft: z.boolean().meta({ description: 'Is message a draft' }).exactOptional(),
      scheduledAt: z
        .string()
        .meta({
          description:
            'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        })
        .exactOptional(),
      contentAvailable: z
        .boolean()
        .meta({
          description:
            'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
        })
        .exactOptional(),
      critical: z
        .boolean()
        .meta({
          description:
            'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
        })
        .exactOptional(),
      priority: z
        .enum(['normal', 'high'])
        .meta({
          description:
            'Set the notification priority. "normal" will consider device battery state and may send notifications later. "high" will always attempt to immediately deliver the notification.',
        })
        .exactOptional(),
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
    z.object({
      messageId: z
        .string()
        .meta({
          description:
            "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
      content: z.string().meta({ description: 'SMS Content.' }),
      topics: z.array(z.string()).meta({ description: 'List of Topic IDs.' }).exactOptional(),
      users: z.array(z.string()).meta({ description: 'List of User IDs.' }).exactOptional(),
      targets: z.array(z.string()).meta({ description: 'List of Targets IDs.' }).exactOptional(),
      draft: z.boolean().meta({ description: 'Is message a draft' }).exactOptional(),
      scheduledAt: z
        .string()
        .meta({
          description:
            'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        })
        .exactOptional(),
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
    z.object({
      messageId: z.string(),
      topics: z.array(z.string()).meta({ description: 'List of Topic IDs.' }).exactOptional(),
      users: z.array(z.string()).meta({ description: 'List of User IDs.' }).exactOptional(),
      targets: z.array(z.string()).meta({ description: 'List of Targets IDs.' }).exactOptional(),
      content: z.string().meta({ description: 'Email Content.' }).exactOptional(),
      draft: z.boolean().meta({ description: 'Is message a draft' }).exactOptional(),
      scheduledAt: z
        .string()
        .meta({
          description:
            'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        })
        .exactOptional(),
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
  .input(z.object({ messageId: z.string() }))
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
  .input(z.object({ messageId: z.string() }))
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
    z.object({
      messageId: z.string(),
      queries: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default([])
        .exactOptional(),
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
    z.object({
      messageId: z.string(),
      queries: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default([])
        .exactOptional(),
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
    z.object({
      queries: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default([])
        .exactOptional(),
      search: z.string().default('').exactOptional(),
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
    z.object({
      providerId: z
        .string()
        .meta({
          description:
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
      name: z.string().meta({ description: 'Provider name.' }),
      authKey: z.string().meta({ description: 'APNS authentication key.' }).exactOptional(),
      authKeyId: z.string().meta({ description: 'APNS authentication key ID.' }).exactOptional(),
      teamId: z.string().meta({ description: 'APNS team ID.' }).exactOptional(),
      bundleId: z.string().meta({ description: 'APNS bundle ID.' }).exactOptional(),
      sandbox: z.boolean().meta({ description: 'Use APNS sandbox environment.' }).exactOptional(),
      enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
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
    z.object({
      providerId: z.string(),
      name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
      enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
      authKey: z.string().meta({ description: 'APNS authentication key.' }).exactOptional(),
      authKeyId: z.string().meta({ description: 'APNS authentication key ID.' }).exactOptional(),
      teamId: z.string().meta({ description: 'APNS team ID.' }).exactOptional(),
      bundleId: z.string().meta({ description: 'APNS bundle ID.' }).exactOptional(),
      sandbox: z.boolean().meta({ description: 'Use APNS sandbox environment.' }).exactOptional(),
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
    z.object({
      providerId: z
        .string()
        .meta({
          description:
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
      name: z.string().meta({ description: 'Provider name.' }),
      serviceAccountJSON: z
        .object({})
        .meta({ description: 'FCM service account JSON.' })
        .exactOptional(),
      enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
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
    z.object({
      providerId: z.string(),
      name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
      enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
      serviceAccountJSON: z
        .object({})
        .meta({ description: 'FCM service account JSON.' })
        .exactOptional(),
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
    z.object({
      providerId: z
        .string()
        .meta({
          description:
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
      name: z.string().meta({ description: 'Provider name.' }),
      apiKey: z.string().meta({ description: 'Mailgun API Key.' }).exactOptional(),
      domain: z.string().meta({ description: 'Mailgun Domain.' }).exactOptional(),
      isEuRegion: z.boolean().meta({ description: 'Set as EU region.' }).exactOptional(),
      fromName: z.string().meta({ description: 'Sender Name.' }).exactOptional(),
      fromEmail: z.string().meta({ description: 'Sender email address.' }).exactOptional(),
      replyToName: z
        .string()
        .meta({
          description:
            'Name set in the reply to field for the mail. Default value is sender name. Reply to name must have reply to email as well.',
        })
        .exactOptional(),
      replyToEmail: z
        .string()
        .meta({
          description:
            'Email set in the reply to field for the mail. Default value is sender email. Reply to email must have reply to name as well.',
        })
        .exactOptional(),
      enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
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
    z.object({
      providerId: z.string(),
      name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
      apiKey: z.string().meta({ description: 'Mailgun API Key.' }).exactOptional(),
      domain: z.string().meta({ description: 'Mailgun Domain.' }).exactOptional(),
      isEuRegion: z.boolean().meta({ description: 'Set as EU region.' }).exactOptional(),
      enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
      fromName: z.string().meta({ description: 'Sender Name.' }).exactOptional(),
      fromEmail: z.string().meta({ description: 'Sender email address.' }).exactOptional(),
      replyToName: z
        .string()
        .meta({
          description: 'Name set in the reply to field for the mail. Default value is sender name.',
        })
        .exactOptional(),
      replyToEmail: z
        .string()
        .meta({
          description:
            'Email set in the reply to field for the mail. Default value is sender email.',
        })
        .exactOptional(),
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
    z.object({
      providerId: z
        .string()
        .meta({
          description:
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
      name: z.string().meta({ description: 'Provider name.' }),
      templateId: z.string().meta({ description: 'Msg91 template ID' }).exactOptional(),
      senderId: z.string().meta({ description: 'Msg91 sender ID.' }).exactOptional(),
      authKey: z.string().meta({ description: 'Msg91 auth key.' }).exactOptional(),
      enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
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
    z.object({
      providerId: z.string(),
      name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
      enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
      templateId: z.string().meta({ description: 'Msg91 template ID.' }).exactOptional(),
      senderId: z.string().meta({ description: 'Msg91 sender ID.' }).exactOptional(),
      authKey: z.string().meta({ description: 'Msg91 auth key.' }).exactOptional(),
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
    z.object({
      providerId: z
        .string()
        .meta({
          description:
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
      name: z.string().meta({ description: 'Provider name.' }),
      apiKey: z.string().meta({ description: 'Sendgrid API key.' }).exactOptional(),
      fromName: z.string().meta({ description: 'Sender Name.' }).exactOptional(),
      fromEmail: z.string().meta({ description: 'Sender email address.' }).exactOptional(),
      replyToName: z
        .string()
        .meta({
          description: 'Name set in the reply to field for the mail. Default value is sender name.',
        })
        .exactOptional(),
      replyToEmail: z
        .string()
        .meta({
          description:
            'Email set in the reply to field for the mail. Default value is sender email.',
        })
        .exactOptional(),
      enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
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
    z.object({
      providerId: z.string(),
      name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
      enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
      apiKey: z.string().meta({ description: 'Sendgrid API key.' }).exactOptional(),
      fromName: z.string().meta({ description: 'Sender Name.' }).exactOptional(),
      fromEmail: z.string().meta({ description: 'Sender email address.' }).exactOptional(),
      replyToName: z
        .string()
        .meta({
          description: 'Name set in the Reply To field for the mail. Default value is Sender Name.',
        })
        .exactOptional(),
      replyToEmail: z
        .string()
        .meta({
          description:
            'Email set in the Reply To field for the mail. Default value is Sender Email.',
        })
        .exactOptional(),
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
    z.object({
      providerId: z
        .string()
        .meta({
          description:
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
      name: z.string().meta({ description: 'Provider name.' }),
      host: z
        .string()
        .meta({
          description:
            'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
        }),
      port: z.int().meta({ description: 'The default SMTP server port.' }).exactOptional(),
      username: z.string().meta({ description: 'Authentication username.' }).exactOptional(),
      password: z.string().meta({ description: 'Authentication password.' }).exactOptional(),
      encryption: z
        .enum(['none', 'ssl', 'tls'])
        .meta({ description: "Encryption type. Can be omitted, 'ssl', or 'tls'" })
        .exactOptional(),
      autoTLS: z.boolean().meta({ description: 'Enable SMTP AutoTLS feature.' }).exactOptional(),
      mailer: z
        .string()
        .meta({ description: 'The value to use for the X-Mailer header.' })
        .exactOptional(),
      fromName: z.string().meta({ description: 'Sender Name.' }).exactOptional(),
      fromEmail: z.string().meta({ description: 'Sender email address.' }).exactOptional(),
      replyToName: z
        .string()
        .meta({
          description: 'Name set in the reply to field for the mail. Default value is sender name.',
        })
        .exactOptional(),
      replyToEmail: z
        .string()
        .meta({
          description:
            'Email set in the reply to field for the mail. Default value is sender email.',
        })
        .exactOptional(),
      enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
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
    z.object({
      providerId: z.string(),
      name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
      host: z
        .string()
        .meta({
          description:
            'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
        })
        .exactOptional(),
      port: z.int().meta({ description: 'SMTP port.' }).exactOptional(),
      username: z.string().meta({ description: 'Authentication username.' }).exactOptional(),
      password: z.string().meta({ description: 'Authentication password.' }).exactOptional(),
      encryption: z
        .enum(['none', 'ssl', 'tls'])
        .meta({ description: "Encryption type. Can be 'ssl' or 'tls'" })
        .exactOptional(),
      autoTLS: z.boolean().meta({ description: 'Enable SMTP AutoTLS feature.' }).exactOptional(),
      mailer: z
        .string()
        .meta({ description: 'The value to use for the X-Mailer header.' })
        .exactOptional(),
      fromName: z.string().meta({ description: 'Sender Name.' }).exactOptional(),
      fromEmail: z.string().meta({ description: 'Sender email address.' }).exactOptional(),
      replyToName: z
        .string()
        .meta({
          description: 'Name set in the Reply To field for the mail. Default value is Sender Name.',
        })
        .exactOptional(),
      replyToEmail: z
        .string()
        .meta({
          description:
            'Email set in the Reply To field for the mail. Default value is Sender Email.',
        })
        .exactOptional(),
      enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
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
    z.object({
      providerId: z
        .string()
        .meta({
          description:
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
      name: z.string().meta({ description: 'Provider name.' }),
      from: z
        .string()
        .meta({
          description:
            "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        })
        .exactOptional(),
      customerId: z.string().meta({ description: 'Telesign customer ID.' }).exactOptional(),
      apiKey: z.string().meta({ description: 'Telesign API key.' }).exactOptional(),
      enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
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
    z.object({
      providerId: z.string(),
      name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
      enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
      customerId: z.string().meta({ description: 'Telesign customer ID.' }).exactOptional(),
      apiKey: z.string().meta({ description: 'Telesign API key.' }).exactOptional(),
      from: z.string().meta({ description: 'Sender number.' }).exactOptional(),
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
    z.object({
      providerId: z
        .string()
        .meta({
          description:
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
      name: z.string().meta({ description: 'Provider name.' }),
      from: z
        .string()
        .meta({
          description:
            "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        })
        .exactOptional(),
      username: z.string().meta({ description: 'Textmagic username.' }).exactOptional(),
      apiKey: z.string().meta({ description: 'Textmagic apiKey.' }).exactOptional(),
      enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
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
    z.object({
      providerId: z.string(),
      name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
      enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
      username: z.string().meta({ description: 'Textmagic username.' }).exactOptional(),
      apiKey: z.string().meta({ description: 'Textmagic apiKey.' }).exactOptional(),
      from: z.string().meta({ description: 'Sender number.' }).exactOptional(),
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
    z.object({
      providerId: z
        .string()
        .meta({
          description:
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
      name: z.string().meta({ description: 'Provider name.' }),
      from: z
        .string()
        .meta({
          description:
            "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        })
        .exactOptional(),
      accountSid: z.string().meta({ description: 'Twilio account secret ID.' }).exactOptional(),
      authToken: z.string().meta({ description: 'Twilio authentication token.' }).exactOptional(),
      enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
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
    z.object({
      providerId: z.string(),
      name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
      enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
      accountSid: z.string().meta({ description: 'Twilio account secret ID.' }).exactOptional(),
      authToken: z.string().meta({ description: 'Twilio authentication token.' }).exactOptional(),
      from: z.string().meta({ description: 'Sender number.' }).exactOptional(),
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
    z.object({
      providerId: z
        .string()
        .meta({
          description:
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
      name: z.string().meta({ description: 'Provider name.' }),
      from: z
        .string()
        .meta({
          description:
            "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        })
        .exactOptional(),
      apiKey: z.string().meta({ description: 'Vonage API key.' }).exactOptional(),
      apiSecret: z.string().meta({ description: 'Vonage API secret.' }).exactOptional(),
      enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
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
    z.object({
      providerId: z.string(),
      name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
      enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
      apiKey: z.string().meta({ description: 'Vonage API key.' }).exactOptional(),
      apiSecret: z.string().meta({ description: 'Vonage API secret.' }).exactOptional(),
      from: z.string().meta({ description: 'Sender number.' }).exactOptional(),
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
  .input(z.object({ providerId: z.string() }))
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
  .input(z.object({ providerId: z.string() }))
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
    z.object({
      providerId: z.string(),
      queries: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default([])
        .exactOptional(),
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
    z.object({
      subscriberId: z.string(),
      queries: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default([])
        .exactOptional(),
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
    z.object({
      queries: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default([])
        .exactOptional(),
      search: z.string().default('').exactOptional(),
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
    z.object({
      topicId: z
        .string()
        .meta({ description: 'Topic ID. Choose a custom Topic ID or a new Topic ID.' }),
      name: z.string().meta({ description: 'Topic Name.' }),
      subscribe: z
        .array(z.string())
        .meta({
          description:
            'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
        })
        .exactOptional(),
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
  .input(z.object({ topicId: z.string() }))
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
  .input(z.object({ topicId: z.string() }))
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
    z.object({
      topicId: z.string(),
      name: z.string().meta({ description: 'Topic Name.' }).exactOptional(),
      subscribe: z
        .array(z.string())
        .meta({
          description:
            'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
        })
        .exactOptional(),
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
    z.object({
      topicId: z.string(),
      queries: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default([])
        .exactOptional(),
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
    z.object({
      topicId: z.string(),
      queries: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default([])
        .exactOptional(),
      search: z.string().default('').exactOptional(),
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
    z.object({
      topicId: z.string(),
      subscriberId: z
        .string()
        .meta({
          description: 'Subscriber ID. Choose a custom Subscriber ID or a new Subscriber ID.',
        }),
      targetId: z
        .string()
        .meta({ description: 'Target ID. The target ID to link to the specified Topic ID.' }),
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
  .input(z.object({ topicId: z.string(), subscriberId: z.string() }))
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
  .input(z.object({ topicId: z.string(), subscriberId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
