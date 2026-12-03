import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': type('string'),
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
    type({
      messageId: type('string').describe(
        "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      subject: type('string').describe('Email Subject.'),
      content: type('string').describe('Email Content.'),
      'topics?': type('string[]').describe('List of Topic IDs.'),
      'users?': type('string[]').describe('List of User IDs.'),
      'targets?': type('string[]').describe('List of Targets IDs.'),
      'cc?': type('string[]').describe('Array of target IDs to be added as CC.'),
      'bcc?': type('string[]').describe('Array of target IDs to be added as BCC.'),
      'attachments?': type('string[]').describe(
        'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
      ),
      'draft?': type('boolean').describe('Is message a draft'),
      'html?': type('boolean').describe('Is content of type HTML'),
      'scheduledAt?': type('string').describe(
        'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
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
    type({
      messageId: type('string'),
      'topics?': type('string[]').describe('List of Topic IDs.'),
      'users?': type('string[]').describe('List of User IDs.'),
      'targets?': type('string[]').describe('List of Targets IDs.'),
      'subject?': type('string').describe('Email Subject.'),
      'content?': type('string').describe('Email Content.'),
      'draft?': type('boolean').describe('Is message a draft'),
      'html?': type('boolean').describe('Is content of type HTML'),
      'cc?': type('string[]').describe('Array of target IDs to be added as CC.'),
      'bcc?': type('string[]').describe('Array of target IDs to be added as BCC.'),
      'scheduledAt?': type('string').describe(
        'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
      ),
      'attachments?': type('string[]').describe(
        'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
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
    type({
      messageId: type('string').describe(
        "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      'title?': type('string').describe('Title for push notification.'),
      'body?': type('string').describe('Body for push notification.'),
      'topics?': type('string[]').describe('List of Topic IDs.'),
      'users?': type('string[]').describe('List of User IDs.'),
      'targets?': type('string[]').describe('List of Targets IDs.'),
      'data?': type({}).describe('Additional key-value pair data for push notification.'),
      'action?': type('string').describe('Action for push notification.'),
      'image?': type('string').describe(
        'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
      ),
      'icon?': type('string').describe(
        'Icon for push notification. Available only for Android and Web Platform.',
      ),
      'sound?': type('string').describe(
        'Sound for push notification. Available only for Android and iOS Platform.',
      ),
      'color?': type('string').describe(
        'Color for push notification. Available only for Android Platform.',
      ),
      'tag?': type('string').describe(
        'Tag for push notification. Available only for Android Platform.',
      ),
      'badge?': type('number.integer').describe(
        'Badge for push notification. Available only for iOS Platform.',
      ),
      'draft?': type('boolean').describe('Is message a draft'),
      'scheduledAt?': type('string').describe(
        'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
      ),
      'contentAvailable?': type('boolean').describe(
        'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
      ),
      'critical?': type('boolean').describe(
        'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
      ),
      'priority?': type("'normal' | 'high'").describe(
        'Set the notification priority. "normal" will consider device state and may not deliver notifications immediately. "high" will always attempt to immediately deliver the notification.',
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
    type({
      messageId: type('string'),
      'topics?': type('string[]').describe('List of Topic IDs.'),
      'users?': type('string[]').describe('List of User IDs.'),
      'targets?': type('string[]').describe('List of Targets IDs.'),
      'title?': type('string').describe('Title for push notification.'),
      'body?': type('string').describe('Body for push notification.'),
      'data?': type({}).describe('Additional Data for push notification.'),
      'action?': type('string').describe('Action for push notification.'),
      'image?': type('string').describe(
        'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
      ),
      'icon?': type('string').describe(
        'Icon for push notification. Available only for Android and Web platforms.',
      ),
      'sound?': type('string').describe(
        'Sound for push notification. Available only for Android and iOS platforms.',
      ),
      'color?': type('string').describe(
        'Color for push notification. Available only for Android platforms.',
      ),
      'tag?': type('string').describe(
        'Tag for push notification. Available only for Android platforms.',
      ),
      'badge?': type('number.integer').describe(
        'Badge for push notification. Available only for iOS platforms.',
      ),
      'draft?': type('boolean').describe('Is message a draft'),
      'scheduledAt?': type('string').describe(
        'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
      ),
      'contentAvailable?': type('boolean').describe(
        'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
      ),
      'critical?': type('boolean').describe(
        'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
      ),
      'priority?': type("'normal' | 'high'").describe(
        'Set the notification priority. "normal" will consider device battery state and may send notifications later. "high" will always attempt to immediately deliver the notification.',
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
    type({
      messageId: type('string').describe(
        "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      content: type('string').describe('SMS Content.'),
      'topics?': type('string[]').describe('List of Topic IDs.'),
      'users?': type('string[]').describe('List of User IDs.'),
      'targets?': type('string[]').describe('List of Targets IDs.'),
      'draft?': type('boolean').describe('Is message a draft'),
      'scheduledAt?': type('string').describe(
        'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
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
    type({
      messageId: type('string'),
      'topics?': type('string[]').describe('List of Topic IDs.'),
      'users?': type('string[]').describe('List of User IDs.'),
      'targets?': type('string[]').describe('List of Targets IDs.'),
      'content?': type('string').describe('Email Content.'),
      'draft?': type('boolean').describe('Is message a draft'),
      'scheduledAt?': type('string').describe(
        'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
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
  .input(type({ messageId: type('string') }))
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
  .input(type({ messageId: type('string') }))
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
    type({
      messageId: type('string'),
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      messageId: type('string'),
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': type('string'),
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
    type({
      providerId: type('string').describe(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Provider name.'),
      'authKey?': type('string').describe('APNS authentication key.'),
      'authKeyId?': type('string').describe('APNS authentication key ID.'),
      'teamId?': type('string').describe('APNS team ID.'),
      'bundleId?': type('string').describe('APNS bundle ID.'),
      'sandbox?': type('boolean').describe('Use APNS sandbox environment.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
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
    type({
      providerId: type('string'),
      'name?': type('string').describe('Provider name.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
      'authKey?': type('string').describe('APNS authentication key.'),
      'authKeyId?': type('string').describe('APNS authentication key ID.'),
      'teamId?': type('string').describe('APNS team ID.'),
      'bundleId?': type('string').describe('APNS bundle ID.'),
      'sandbox?': type('boolean').describe('Use APNS sandbox environment.'),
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
    type({
      providerId: type('string').describe(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Provider name.'),
      'serviceAccountJSON?': type({}).describe('FCM service account JSON.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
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
    type({
      providerId: type('string'),
      'name?': type('string').describe('Provider name.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
      'serviceAccountJSON?': type({}).describe('FCM service account JSON.'),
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
    type({
      providerId: type('string').describe(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Provider name.'),
      'apiKey?': type('string').describe('Mailgun API Key.'),
      'domain?': type('string').describe('Mailgun Domain.'),
      'isEuRegion?': type('boolean').describe('Set as EU region.'),
      'fromName?': type('string').describe('Sender Name.'),
      'fromEmail?': type('string').describe('Sender email address.'),
      'replyToName?': type('string').describe(
        'Name set in the reply to field for the mail. Default value is sender name. Reply to name must have reply to email as well.',
      ),
      'replyToEmail?': type('string').describe(
        'Email set in the reply to field for the mail. Default value is sender email. Reply to email must have reply to name as well.',
      ),
      'enabled?': type('boolean').describe('Set as enabled.'),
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
    type({
      providerId: type('string'),
      'name?': type('string').describe('Provider name.'),
      'apiKey?': type('string').describe('Mailgun API Key.'),
      'domain?': type('string').describe('Mailgun Domain.'),
      'isEuRegion?': type('boolean').describe('Set as EU region.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
      'fromName?': type('string').describe('Sender Name.'),
      'fromEmail?': type('string').describe('Sender email address.'),
      'replyToName?': type('string').describe(
        'Name set in the reply to field for the mail. Default value is sender name.',
      ),
      'replyToEmail?': type('string').describe(
        'Email set in the reply to field for the mail. Default value is sender email.',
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
    type({
      providerId: type('string').describe(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Provider name.'),
      'templateId?': type('string').describe('Msg91 template ID'),
      'senderId?': type('string').describe('Msg91 sender ID.'),
      'authKey?': type('string').describe('Msg91 auth key.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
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
    type({
      providerId: type('string'),
      'name?': type('string').describe('Provider name.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
      'templateId?': type('string').describe('Msg91 template ID.'),
      'senderId?': type('string').describe('Msg91 sender ID.'),
      'authKey?': type('string').describe('Msg91 auth key.'),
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
    type({
      providerId: type('string').describe(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Provider name.'),
      'apiKey?': type('string').describe('Sendgrid API key.'),
      'fromName?': type('string').describe('Sender Name.'),
      'fromEmail?': type('string').describe('Sender email address.'),
      'replyToName?': type('string').describe(
        'Name set in the reply to field for the mail. Default value is sender name.',
      ),
      'replyToEmail?': type('string').describe(
        'Email set in the reply to field for the mail. Default value is sender email.',
      ),
      'enabled?': type('boolean').describe('Set as enabled.'),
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
    type({
      providerId: type('string'),
      'name?': type('string').describe('Provider name.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
      'apiKey?': type('string').describe('Sendgrid API key.'),
      'fromName?': type('string').describe('Sender Name.'),
      'fromEmail?': type('string').describe('Sender email address.'),
      'replyToName?': type('string').describe(
        'Name set in the Reply To field for the mail. Default value is Sender Name.',
      ),
      'replyToEmail?': type('string').describe(
        'Email set in the Reply To field for the mail. Default value is Sender Email.',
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
    type({
      providerId: type('string').describe(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Provider name.'),
      host: type('string').describe(
        'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
      ),
      'port?': type('number.integer').describe('The default SMTP server port.'),
      'username?': type('string').describe('Authentication username.'),
      'password?': type('string').describe('Authentication password.'),
      'encryption?': type("'none' | 'ssl' | 'tls'").describe(
        "Encryption type. Can be omitted, 'ssl', or 'tls'",
      ),
      'autoTLS?': type('boolean').describe('Enable SMTP AutoTLS feature.'),
      'mailer?': type('string').describe('The value to use for the X-Mailer header.'),
      'fromName?': type('string').describe('Sender Name.'),
      'fromEmail?': type('string').describe('Sender email address.'),
      'replyToName?': type('string').describe(
        'Name set in the reply to field for the mail. Default value is sender name.',
      ),
      'replyToEmail?': type('string').describe(
        'Email set in the reply to field for the mail. Default value is sender email.',
      ),
      'enabled?': type('boolean').describe('Set as enabled.'),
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
    type({
      providerId: type('string'),
      'name?': type('string').describe('Provider name.'),
      'host?': type('string').describe(
        'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
      ),
      'port?': type('number.integer').describe('SMTP port.'),
      'username?': type('string').describe('Authentication username.'),
      'password?': type('string').describe('Authentication password.'),
      'encryption?': type("'none' | 'ssl' | 'tls'").describe(
        "Encryption type. Can be 'ssl' or 'tls'",
      ),
      'autoTLS?': type('boolean').describe('Enable SMTP AutoTLS feature.'),
      'mailer?': type('string').describe('The value to use for the X-Mailer header.'),
      'fromName?': type('string').describe('Sender Name.'),
      'fromEmail?': type('string').describe('Sender email address.'),
      'replyToName?': type('string').describe(
        'Name set in the Reply To field for the mail. Default value is Sender Name.',
      ),
      'replyToEmail?': type('string').describe(
        'Email set in the Reply To field for the mail. Default value is Sender Email.',
      ),
      'enabled?': type('boolean').describe('Set as enabled.'),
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
    type({
      providerId: type('string').describe(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Provider name.'),
      'from?': type('string').describe(
        "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      ),
      'customerId?': type('string').describe('Telesign customer ID.'),
      'apiKey?': type('string').describe('Telesign API key.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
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
    type({
      providerId: type('string'),
      'name?': type('string').describe('Provider name.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
      'customerId?': type('string').describe('Telesign customer ID.'),
      'apiKey?': type('string').describe('Telesign API key.'),
      'from?': type('string').describe('Sender number.'),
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
    type({
      providerId: type('string').describe(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Provider name.'),
      'from?': type('string').describe(
        "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      ),
      'username?': type('string').describe('Textmagic username.'),
      'apiKey?': type('string').describe('Textmagic apiKey.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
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
    type({
      providerId: type('string'),
      'name?': type('string').describe('Provider name.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
      'username?': type('string').describe('Textmagic username.'),
      'apiKey?': type('string').describe('Textmagic apiKey.'),
      'from?': type('string').describe('Sender number.'),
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
    type({
      providerId: type('string').describe(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Provider name.'),
      'from?': type('string').describe(
        "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      ),
      'accountSid?': type('string').describe('Twilio account secret ID.'),
      'authToken?': type('string').describe('Twilio authentication token.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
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
    type({
      providerId: type('string'),
      'name?': type('string').describe('Provider name.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
      'accountSid?': type('string').describe('Twilio account secret ID.'),
      'authToken?': type('string').describe('Twilio authentication token.'),
      'from?': type('string').describe('Sender number.'),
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
    type({
      providerId: type('string').describe(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Provider name.'),
      'from?': type('string').describe(
        "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      ),
      'apiKey?': type('string').describe('Vonage API key.'),
      'apiSecret?': type('string').describe('Vonage API secret.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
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
    type({
      providerId: type('string'),
      'name?': type('string').describe('Provider name.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
      'apiKey?': type('string').describe('Vonage API key.'),
      'apiSecret?': type('string').describe('Vonage API secret.'),
      'from?': type('string').describe('Sender number.'),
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
  .input(type({ providerId: type('string') }))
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
  .input(type({ providerId: type('string') }))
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
    type({
      providerId: type('string'),
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      subscriberId: type('string'),
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': type('string'),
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
    type({
      topicId: type('string').describe('Topic ID. Choose a custom Topic ID or a new Topic ID.'),
      name: type('string').describe('Topic Name.'),
      'subscribe?': type('string[]').describe(
        'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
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
  .input(type({ topicId: type('string') }))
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
  .input(type({ topicId: type('string') }))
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
    type({
      topicId: type('string'),
      'name?': type('string').describe('Topic Name.'),
      'subscribe?': type('string[]').describe(
        'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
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
    type({
      topicId: type('string'),
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      topicId: type('string'),
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': type('string'),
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
    type({
      topicId: type('string'),
      subscriberId: type('string').describe(
        'Subscriber ID. Choose a custom Subscriber ID or a new Subscriber ID.',
      ),
      targetId: type('string').describe(
        'Target ID. The target ID to link to the specified Topic ID.',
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
  .input(type({ topicId: type('string'), subscriberId: type('string') }))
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
  .input(type({ topicId: type('string'), subscriberId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
