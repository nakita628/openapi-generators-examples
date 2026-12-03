import * as z from 'zod'

export const GoogleCloudAdvisorynotificationsV1CsvCsvRowSchema = z
  .object({
    entries: z
      .array(z.string())
      .meta({
        description:
          'The data entries in a CSV file row, as a string array rather than a single comma-separated string.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A representation of a single data row in a CSV file.' })

export type GoogleCloudAdvisorynotificationsV1CsvCsvRowSchema = z.infer<
  typeof GoogleCloudAdvisorynotificationsV1CsvCsvRowSchema
>

export const GoogleCloudAdvisorynotificationsV1CsvSchema = z
  .object({
    dataRows: z
      .array(GoogleCloudAdvisorynotificationsV1CsvCsvRowSchema)
      .meta({
        description:
          'The list of data rows in a CSV file, as string arrays rather than as a single comma-separated string.',
      })
      .exactOptional(),
    headers: z
      .array(z.string())
      .meta({ description: 'The list of headers for data columns in a CSV file.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A representation of a CSV file attachment, as a list of column headers and a list of data rows.',
  })

export type GoogleCloudAdvisorynotificationsV1CsvSchema = z.infer<
  typeof GoogleCloudAdvisorynotificationsV1CsvSchema
>

export const GoogleCloudAdvisorynotificationsV1AttachmentSchema = z
  .object({
    csv: GoogleCloudAdvisorynotificationsV1CsvSchema.meta({
      description: 'A CSV file attachment. Max size is 10 MB.',
    }).exactOptional(),
    displayName: z.string().meta({ description: 'The title of the attachment.' }).exactOptional(),
  })
  .meta({ description: 'Attachment with specific information about the issue.' })

export type GoogleCloudAdvisorynotificationsV1AttachmentSchema = z.infer<
  typeof GoogleCloudAdvisorynotificationsV1AttachmentSchema
>

export const GoogleCloudAdvisorynotificationsV1TextSchema = z
  .object({
    enText: z.string().meta({ description: 'The English copy.' }).exactOptional(),
    localizationState: z
      .enum([
        'LOCALIZATION_STATE_UNSPECIFIED',
        'LOCALIZATION_STATE_NOT_APPLICABLE',
        'LOCALIZATION_STATE_PENDING',
        'LOCALIZATION_STATE_COMPLETED',
      ])
      .meta({ description: 'Status of the localization.' })
      .exactOptional(),
    localizedText: z
      .string()
      .meta({ description: 'The requested localized copy (if applicable).' })
      .exactOptional(),
  })
  .meta({ description: 'A text object containing the English text and its localized copies.' })

export type GoogleCloudAdvisorynotificationsV1TextSchema = z.infer<
  typeof GoogleCloudAdvisorynotificationsV1TextSchema
>

export const GoogleCloudAdvisorynotificationsV1MessageBodySchema = z
  .object({
    text: GoogleCloudAdvisorynotificationsV1TextSchema.meta({
      description: 'The text content of the message body.',
    }).exactOptional(),
  })
  .meta({ description: 'A message body containing text.' })

export type GoogleCloudAdvisorynotificationsV1MessageBodySchema = z.infer<
  typeof GoogleCloudAdvisorynotificationsV1MessageBodySchema
>

export const GoogleCloudAdvisorynotificationsV1MessageSchema = z
  .object({
    attachments: z
      .array(GoogleCloudAdvisorynotificationsV1AttachmentSchema)
      .meta({ description: 'The attachments to download.' })
      .exactOptional(),
    body: GoogleCloudAdvisorynotificationsV1MessageBodySchema.meta({
      description: 'The message content.',
    }).exactOptional(),
    createTime: z.string().meta({ description: 'The Message creation timestamp.' }).exactOptional(),
    localizationTime: z
      .string()
      .meta({ description: 'Time when Message was localized' })
      .exactOptional(),
  })
  .meta({ description: 'A message which contains notification details.' })

export type GoogleCloudAdvisorynotificationsV1MessageSchema = z.infer<
  typeof GoogleCloudAdvisorynotificationsV1MessageSchema
>

export const GoogleCloudAdvisorynotificationsV1SubjectSchema = z
  .object({
    text: GoogleCloudAdvisorynotificationsV1TextSchema.meta({
      description: 'The text content.',
    }).exactOptional(),
  })
  .meta({ description: 'A subject line of a notification.' })

export type GoogleCloudAdvisorynotificationsV1SubjectSchema = z.infer<
  typeof GoogleCloudAdvisorynotificationsV1SubjectSchema
>

export const GoogleCloudAdvisorynotificationsV1NotificationSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. Time the notification was created.', readOnly: true })
      .exactOptional(),
    messages: z
      .array(GoogleCloudAdvisorynotificationsV1MessageSchema)
      .meta({ description: 'A list of messages in the notification.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the notification. Format: organizations/{organization}/locations/{location}/notifications/{notification}.',
      })
      .exactOptional(),
    notificationType: z
      .enum([
        'NOTIFICATION_TYPE_UNSPECIFIED',
        'NOTIFICATION_TYPE_SECURITY_PRIVACY_ADVISORY',
        'NOTIFICATION_TYPE_SENSITIVE_ACTIONS',
      ])
      .meta({ description: 'Type of notification' })
      .exactOptional(),
    subject: GoogleCloudAdvisorynotificationsV1SubjectSchema.meta({
      description: 'The subject line of the notification.',
    }).exactOptional(),
  })
  .meta({
    description: 'A notification object for notifying customers about security and privacy issues.',
  })

export type GoogleCloudAdvisorynotificationsV1NotificationSchema = z.infer<
  typeof GoogleCloudAdvisorynotificationsV1NotificationSchema
>

export const GoogleCloudAdvisorynotificationsV1ListNotificationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    notifications: z
      .array(GoogleCloudAdvisorynotificationsV1NotificationSchema)
      .meta({ description: 'List of notifications under a given parent.' })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({ description: 'Estimation of a total number of notifications.' })
      .exactOptional(),
  })
  .meta({ description: 'Response of ListNotifications endpoint.' })

export type GoogleCloudAdvisorynotificationsV1ListNotificationsResponseSchema = z.infer<
  typeof GoogleCloudAdvisorynotificationsV1ListNotificationsResponseSchema
>
