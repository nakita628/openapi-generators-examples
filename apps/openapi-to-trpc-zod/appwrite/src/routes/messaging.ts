import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const messagingRouter = t.router({
  getMessagingMessages: t.procedure
    .input(
      z.object({
        queries: z.array(z.string()).default([]).exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    )
    .output(MessageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingMessagesEmail: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingMessagesEmailMessageId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingMessagesPush: t.procedure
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
            description:
              'Sound for push notification. Available only for Android and iOS Platform.',
          })
          .exactOptional(),
        color: z
          .string()
          .meta({
            description: 'Color for push notification. Available only for Android Platform.',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingMessagesPushMessageId: t.procedure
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
            description:
              'Icon for push notification. Available only for Android and Web platforms.',
          })
          .exactOptional(),
        sound: z
          .string()
          .meta({
            description:
              'Sound for push notification. Available only for Android and iOS platforms.',
          })
          .exactOptional(),
        color: z
          .string()
          .meta({
            description: 'Color for push notification. Available only for Android platforms.',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingMessagesSms: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingMessagesSmsMessageId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingMessagesMessageId: t.procedure
    .input(z.object({ messageId: z.string() }))
    .output(MessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessagingMessagesMessageId: t.procedure
    .input(z.object({ messageId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingMessagesMessageIdLogs: t.procedure
    .input(
      z.object({ messageId: z.string(), queries: z.array(z.string()).default([]).exactOptional() }),
    )
    .output(LogListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingMessagesMessageIdTargets: t.procedure
    .input(
      z.object({ messageId: z.string(), queries: z.array(z.string()).default([]).exactOptional() }),
    )
    .output(TargetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingProviders: t.procedure
    .input(
      z.object({
        queries: z.array(z.string()).default([]).exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    )
    .output(ProviderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingProvidersApns: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingProvidersApnsProviderId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingProvidersFcm: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingProvidersFcmProviderId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingProvidersMailgun: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingProvidersMailgunProviderId: t.procedure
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
            description:
              'Name set in the reply to field for the mail. Default value is sender name.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingProvidersMsg91: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingProvidersMsg91ProviderId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingProvidersSendgrid: t.procedure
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
            description:
              'Name set in the reply to field for the mail. Default value is sender name.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingProvidersSendgridProviderId: t.procedure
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
            description:
              'Name set in the Reply To field for the mail. Default value is Sender Name.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingProvidersSmtp: t.procedure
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
            description:
              'Name set in the reply to field for the mail. Default value is sender name.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingProvidersSmtpProviderId: t.procedure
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
            description:
              'Name set in the Reply To field for the mail. Default value is Sender Name.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingProvidersTelesign: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingProvidersTelesignProviderId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingProvidersTextmagic: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingProvidersTextmagicProviderId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingProvidersTwilio: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingProvidersTwilioProviderId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingProvidersVonage: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingProvidersVonageProviderId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingProvidersProviderId: t.procedure
    .input(z.object({ providerId: z.string() }))
    .output(ProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessagingProvidersProviderId: t.procedure
    .input(z.object({ providerId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingProvidersProviderIdLogs: t.procedure
    .input(
      z.object({
        providerId: z.string(),
        queries: z.array(z.string()).default([]).exactOptional(),
      }),
    )
    .output(LogListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingSubscribersSubscriberIdLogs: t.procedure
    .input(
      z.object({
        subscriberId: z.string(),
        queries: z.array(z.string()).default([]).exactOptional(),
      }),
    )
    .output(LogListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingTopics: t.procedure
    .input(
      z.object({
        queries: z.array(z.string()).default([]).exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    )
    .output(TopicListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingTopics: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingTopicsTopicId: t.procedure
    .input(z.object({ topicId: z.string() }))
    .output(TopicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessagingTopicsTopicId: t.procedure
    .input(z.object({ topicId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingTopicsTopicId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingTopicsTopicIdLogs: t.procedure
    .input(
      z.object({ topicId: z.string(), queries: z.array(z.string()).default([]).exactOptional() }),
    )
    .output(LogListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingTopicsTopicIdSubscribers: t.procedure
    .input(
      z.object({
        topicId: z.string(),
        queries: z.array(z.string()).default([]).exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    )
    .output(SubscriberListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingTopicsTopicIdSubscribers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingTopicsTopicIdSubscribersSubscriberId: t.procedure
    .input(z.object({ topicId: z.string(), subscriberId: z.string() }))
    .output(SubscriberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessagingTopicsTopicIdSubscribersSubscriberId: t.procedure
    .input(z.object({ topicId: z.string(), subscriberId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
