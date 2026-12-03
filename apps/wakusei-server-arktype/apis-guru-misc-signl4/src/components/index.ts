import { type } from 'arktype'

export const AlertAnnotationInfoSchema = type({
  'annotationType?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'string | null',
  'text?': 'string | null',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'userId?': 'string | null',
  '+': 'reject',
})

export type AlertAnnotationInfoSchema = typeof AlertAnnotationInfoSchema.infer

export const EncodingSchema = type('0 | 1')

export type EncodingSchema = typeof EncodingSchema.infer

export const AlertAttachmentSchema = type({
  'content?': 'string | null',
  'contentType?': 'string | null',
  'encoding?': EncodingSchema,
  'id?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type AlertAttachmentSchema = typeof AlertAttachmentSchema.infer

export const AlertAttachmentInfoSchema = type({
  'contentType?': 'string | null',
  'id?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type AlertAttachmentInfoSchema = typeof AlertAttachmentInfoSchema.infer

export const AlertAuditReportFileInfoSchema = type({ '+': 'reject' })

export type AlertAuditReportFileInfoSchema = typeof AlertAuditReportFileInfoSchema.infer

export const AlertCountsSchema = type({
  'acked?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'closed?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'end?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'lastModified?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'start?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'unhandled?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type AlertCountsSchema = typeof AlertCountsSchema.infer

export const AlertDeliveryStatusCodesSchema = type('0 | 1 | 2 | 4 | 6 | 8 | 22 | 24 | 26 | 30 | 31')

export type AlertDeliveryStatusCodesSchema = typeof AlertDeliveryStatusCodesSchema.infer

export const UserDeliveryStatusInfoCodesSchema = type(
  '0 | 1 | 2 | 4 | 6 | 8 | 24 | 26 | 30 | 31 | 32',
)

export type UserDeliveryStatusInfoCodesSchema = typeof UserDeliveryStatusInfoCodesSchema.infer

export const UserDeliveryStatusInfoSchema = type({
  'statusCode?': UserDeliveryStatusInfoCodesSchema,
  'userId?': 'string | null',
  '+': 'reject',
})

export type UserDeliveryStatusInfoSchema = typeof UserDeliveryStatusInfoSchema.infer

export const AlertDeliveryStatusInfoSchema = type({
  'statusCode?': AlertDeliveryStatusCodesSchema,
  'users?': type(type(UserDeliveryStatusInfoSchema).array()).or('null'),
  '+': 'reject',
})

export type AlertDeliveryStatusInfoSchema = typeof AlertDeliveryStatusInfoSchema.infer

export const AlertFilterActionsSchema = type('0 | 1 | 2')

export type AlertFilterActionsSchema = typeof AlertFilterActionsSchema.infer

export const AlertFilterModesSchema = type('0 | 1')

export type AlertFilterModesSchema = typeof AlertFilterModesSchema.infer

export const PagedResultsPublicContinuationTokenSchema = type({
  'nextPartitionKey?': 'string | null',
  'nextRowKey?': 'string | null',
  'nextTableName?': 'string | null',
  '+': 'reject',
})

export type PagedResultsPublicContinuationTokenSchema =
  typeof PagedResultsPublicContinuationTokenSchema.infer

export const AlertStatusCodesSchema = type('0 | 1 | 2 | 4 | 8 | 16 | 32')

export type AlertStatusCodesSchema = typeof AlertStatusCodesSchema.infer

export const AlertFilterPublicSchema = type({
  'alertIds?': 'string[] | null',
  'alertsAfterId?': 'string | null',
  'categoryIds?': 'string[] | null',
  'continuationToken?': PagedResultsPublicContinuationTokenSchema,
  'maxCreationDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'minCreationDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'modifiedSince?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'showPersonalHiddenCategories?': 'boolean',
  'statusCodes?': AlertStatusCodesSchema,
  'teamId?': 'string | null',
  'textToSearch?': 'string | null',
  '+': 'reject',
})

export type AlertFilterPublicSchema = typeof AlertFilterPublicSchema.infer

export const AlertHistoryInfoUserEntryTypeSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7')

export type AlertHistoryInfoUserEntryTypeSchema = typeof AlertHistoryInfoUserEntryTypeSchema.infer

export const AlertHistoryInfoEntrySchema = type({
  'id?': 'string | null',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'type?': AlertHistoryInfoUserEntryTypeSchema,
  'userId?': 'string | null',
  '+': 'reject',
})

export type AlertHistoryInfoEntrySchema = typeof AlertHistoryInfoEntrySchema.infer

export const AlertHistoryInfoDetailedSchema = type({
  'acknowledged?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'acknowledgedgements?': 'string[] | null',
  'closed?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'closedBy?': 'string | null',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'historyEntries?': type(type(AlertHistoryInfoEntrySchema).array()).or('null'),
  '+': 'reject',
})

export type AlertHistoryInfoDetailedSchema = typeof AlertHistoryInfoDetailedSchema.infer

export const EventSourceTypesSchema = type('0 | 1 | 2 | 3 | 4 | 5')

export type EventSourceTypesSchema = typeof EventSourceTypesSchema.infer

export const EventParameterTypesSchema = type.enumerated(
  0,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  14,
  15,
  16,
  17,
  100,
)

export type EventParameterTypesSchema = typeof EventParameterTypesSchema.infer

export const EventParameterInfoSchema = type({
  'name?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'type?': EventParameterTypesSchema,
  'value?': 'string | null',
  '+': 'reject',
})

export type EventParameterInfoSchema = typeof EventParameterInfoSchema.infer

export const AlertSeveritiesSchema = type('0 | 1 | 2')

export type AlertSeveritiesSchema = typeof AlertSeveritiesSchema.infer

export const AlertInfoSchema = type({
  'annotations?': type(type(AlertAnnotationInfoSchema).array()).or('null'),
  'attachments?': type(type(AlertAttachmentSchema).array()).or('null'),
  'category?': 'string | null',
  'categoryId?': 'string | null',
  'eventId?': 'string | null',
  'eventSourceId?': 'string | null',
  'eventSourceType?': EventSourceTypesSchema,
  'flags?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'history?': AlertHistoryInfoDetailedSchema,
  'id?': 'string | null',
  'lastModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'parameters?': type(type(EventParameterInfoSchema).array()).or('null'),
  'severity?': AlertSeveritiesSchema,
  'status?': AlertStatusCodesSchema,
  'subscriptionId?': 'string | null',
  'teamId?': 'string | null',
  'text?': 'string | null',
  'title?': 'string | null',
  '+': 'reject',
})

export type AlertInfoSchema = typeof AlertInfoSchema.infer

export const AlertNotificationInfoChannelTypeSchema = type('0 | 1 | 2 | 4 | 8 | 16')

export type AlertNotificationInfoChannelTypeSchema =
  typeof AlertNotificationInfoChannelTypeSchema.infer

export const AlertNotificationInfoMessageStatusSchema = type(
  '0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10',
)

export type AlertNotificationInfoMessageStatusSchema =
  typeof AlertNotificationInfoMessageStatusSchema.infer

export const AlertNotificationInfoUserStatusSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6')

export type AlertNotificationInfoUserStatusSchema =
  typeof AlertNotificationInfoUserStatusSchema.infer

export const AlertNotificationInfoSchema = type({
  'address?': 'string | null',
  'channelType?': AlertNotificationInfoChannelTypeSchema,
  'deviceName?': 'string | null',
  'lastUpdate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'messageStatus?': AlertNotificationInfoMessageStatusSchema,
  'userId?': 'string | null',
  'userStatus?': AlertNotificationInfoUserStatusSchema,
  '+': 'reject',
})

export type AlertNotificationInfoSchema = typeof AlertNotificationInfoSchema.infer

export const AlertReportSchema = type({
  'last24Hours?': AlertCountsSchema,
  'subscriptionId?': 'string | null',
  'teamCurrentDuty?': AlertCountsSchema,
  'teamId?': 'string | null',
  'teamLastDuty?': AlertCountsSchema,
  'userId?': 'string | null',
  'userLastDutyChange?': AlertCountsSchema,
  '+': 'reject',
})

export type AlertReportSchema = typeof AlertReportSchema.infer

export const AlertResponseModesSchema = type('2 | 4')

export type AlertResponseModesSchema = typeof AlertResponseModesSchema.infer

export const TeamCategoryOptOutModesSchema = type('0 | 1 | 2')

export type TeamCategoryOptOutModesSchema = typeof TeamCategoryOptOutModesSchema.infer

export const PersistentNotificationModesSchema = type('0 | 1')

export type PersistentNotificationModesSchema = typeof PersistentNotificationModesSchema.infer

export const AlertSettingsSchema = type({
  'filterAction?': AlertFilterActionsSchema,
  'filterMode?': AlertFilterModesSchema,
  'optOutMode?': TeamCategoryOptOutModesSchema,
  'persistentNotificicationMode?': PersistentNotificationModesSchema,
  'responseMode?': AlertResponseModesSchema,
  'responseTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type AlertSettingsSchema = typeof AlertSettingsSchema.infer

export const CategoryAugmentationTypeSchema = type('0 | 1 | 2 | 3')

export type CategoryAugmentationTypeSchema = typeof CategoryAugmentationTypeSchema.infer

export const CategoryAugmentationSchema = type({
  'enabled?': 'boolean',
  'name?': 'string | null',
  'type?': CategoryAugmentationTypeSchema,
  'value?': 'string | null',
  '+': 'reject',
})

export type CategoryAugmentationSchema = typeof CategoryAugmentationSchema.infer

export const KeywordMatchingTypeSchema = type('0 | 1')

export type KeywordMatchingTypeSchema = typeof KeywordMatchingTypeSchema.infer

export const CategoryInfoOptionsSchema = type('0 | 1 | 2 | 4 | 8')

export type CategoryInfoOptionsSchema = typeof CategoryInfoOptionsSchema.infer

export const CategoryInfoSchema = type({
  'augmentations?': type(type(CategoryAugmentationSchema).array()).or('null'),
  'color?': 'string | null',
  'id?': 'string | null',
  'imageName?': 'string | null',
  'isDefault?': 'boolean',
  'keywordMatching?': KeywordMatchingTypeSchema,
  'keywords?': 'string[] | null',
  'lastMatch?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'name?': 'string | null',
  'options?': CategoryInfoOptionsSchema,
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type CategoryInfoSchema = typeof CategoryInfoSchema.infer

export const CategoryMetricsSchema = type({
  'categoryId?': 'string | null',
  'last24Hours?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'lastAlert?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'subscriberCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type CategoryMetricsSchema = typeof CategoryMetricsSchema.infer

export const CategorySubscriptionStatusSchema = type('0 | 1 | 2')

export type CategorySubscriptionStatusSchema = typeof CategorySubscriptionStatusSchema.infer

export const CategorySubscriptionInfoSchema = type({
  'status?': CategorySubscriptionStatusSchema,
  'userId?': 'string | null',
  '+': 'reject',
})

export type CategorySubscriptionInfoSchema = typeof CategorySubscriptionInfoSchema.infer

export const StatusChangeScopeSchema = type('0 | 1 | 2')

export type StatusChangeScopeSchema = typeof StatusChangeScopeSchema.infer

export const ChangeAlertStatusFilterInfoSchema = type({
  'categoryIds?': 'string[] | null',
  'maxDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'minDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'scope?': StatusChangeScopeSchema,
  'teamIds?': 'string[] | null',
  '+': 'reject',
})

export type ChangeAlertStatusFilterInfoSchema = typeof ChangeAlertStatusFilterInfoSchema.infer

export const ChangeAlertStatusInfoSchema = type({
  'description?': 'string | null',
  'userId?': 'string | null',
  '+': 'reject',
})

export type ChangeAlertStatusInfoSchema = typeof ChangeAlertStatusInfoSchema.infer

export const ChangeAlertStatusMultipleInfoSchema = type({
  'alertIds?': 'string[] | null',
  'description?': 'string | null',
  'userId?': 'string | null',
  '+': 'reject',
})

export type ChangeAlertStatusMultipleInfoSchema = typeof ChangeAlertStatusMultipleInfoSchema.infer

export const ChannelPriceInfoSchema = type({
  'smsPerMessage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'voicePerMinute?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ChannelPriceInfoSchema = typeof ChannelPriceInfoSchema.infer

export const ChannelTypesSchema = type('0 | 1 | 2 | 4 | 8 | 16')

export type ChannelTypesSchema = typeof ChannelTypesSchema.infer

export const DeviceTypeSchema = type('0 | 1 | 2')

export type DeviceTypeSchema = typeof DeviceTypeSchema.infer

export const DeviceSchema = type({
  'appVersion?': 'string | null',
  'deviceId?': 'string | null',
  'name?': 'string | null',
  'osVersion?': 'string | null',
  'ringtone?': 'string | null',
  'ringtoneDisabled?': 'boolean',
  'type?': DeviceTypeSchema,
  '+': 'reject',
})

export type DeviceSchema = typeof DeviceSchema.infer

export const ContactAddressInfoSchema = type({
  'address?': 'string | null',
  'channel?': ChannelTypesSchema,
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'device?': DeviceSchema,
  'id?': 'string | null',
  'lastUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'options?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'userId?': 'string | null',
  '+': 'reject',
})

export type ContactAddressInfoSchema = typeof ContactAddressInfoSchema.infer

export const DeleteRangeInfoSchema = type({
  'from?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'to?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type DeleteRangeInfoSchema = typeof DeleteRangeInfoSchema.infer

export const DutyAuditReportFileInfoSchema = type({ '+': 'reject' })

export type DutyAuditReportFileInfoSchema = typeof DutyAuditReportFileInfoSchema.infer

export const DutySummaryInfoSchema = type({
  'dutyEnd?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'dutyId?': 'string | null',
  'dutyStart?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type DutySummaryInfoSchema = typeof DutySummaryInfoSchema.infer

export const ErrorResponseContentBaseSchema = type({
  'details?': 'string | null',
  'message?': 'string | null',
  '+': 'reject',
})

export type ErrorResponseContentBaseSchema = typeof ErrorResponseContentBaseSchema.infer

export const ErrorResponseContentSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'details?': 'string | null',
  'errors?': type(type(ErrorResponseContentBaseSchema).array()).or('null'),
  'message?': 'string | null',
  'requestId?': 'string | null',
  '+': 'reject',
})

export type ErrorResponseContentSchema = typeof ErrorResponseContentSchema.infer

export const EventStatusCodesSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 1000')

export type EventStatusCodesSchema = typeof EventStatusCodesSchema.infer

export const EventFilterSchema = type({
  'continuationToken?': PagedResultsPublicContinuationTokenSchema,
  'eventStatusCode?': EventStatusCodesSchema,
  'maxCreationDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'minCreationDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'modifiedSince?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'teamId?': 'string | null',
  'textToSearch?': 'string | null',
  '+': 'reject',
})

export type EventFilterSchema = typeof EventFilterSchema.infer

export const EventSeveritiesSchema = type('0 | 1 | 2')

export type EventSeveritiesSchema = typeof EventSeveritiesSchema.infer

export const EventSourceEndpointTypesSchema = type('0 | 1 | 2 | 3')

export type EventSourceEndpointTypesSchema = typeof EventSourceEndpointTypesSchema.infer

export const EventSourceEndpointInfoSchema = type({
  'address?': 'string | null',
  'groupId?': 'string | null',
  'lastEventRaised?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'subscriptionId?': 'string | null',
  'teamId?': 'string | null',
  'type?': EventSourceEndpointTypesSchema,
  '+': 'reject',
})

export type EventSourceEndpointInfoSchema = typeof EventSourceEndpointInfoSchema.infer

export const ScriptDescriptionDataSchema = type({
  'description?': 'string | null',
  'name?': 'string | null',
  'scriptType?': 'string | null',
  'shortDescription?': 'string | null',
  '+': 'reject',
})

export type ScriptDescriptionDataSchema = typeof ScriptDescriptionDataSchema.infer

export const ScriptLocalizationDetailSchema = type({
  'configMetadata?': 'unknown | null',
  'data?': ScriptDescriptionDataSchema,
  'language?': 'string | null',
  '+': 'reject',
})

export type ScriptLocalizationDetailSchema = typeof ScriptLocalizationDetailSchema.infer

export const InventoryScriptInfoSchema = type({
  'config?': 'unknown | null',
  'data?': ScriptDescriptionDataSchema,
  'eventPattern?': 'unknown | null',
  'scriptId?': 'string | null',
  'scriptLocalizationDetails?': type(type(ScriptLocalizationDetailSchema).array()).or('null'),
  'scriptName?': 'string | null',
  'visibility?': 'string | null',
  '+': 'reject',
})

export type InventoryScriptInfoSchema = typeof InventoryScriptInfoSchema.infer

export const InvitedUserInfoSchema = type({
  'id?': 'string | null',
  'isInvite?': 'boolean',
  'mail?': 'string | null',
  'name?': 'string | null',
  'roleId?': 'string | null',
  '+': 'reject',
})

export type InvitedUserInfoSchema = typeof InvitedUserInfoSchema.infer

export const OverviewAlertSchema = type({
  'alertDeliveryStatus?': AlertDeliveryStatusInfoSchema,
  'annotations?': type(type(AlertAnnotationInfoSchema).array()).or('null'),
  'categoryId?': 'string | null',
  'eventId?': 'string | null',
  'flags?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'historyDetailed?': AlertHistoryInfoDetailedSchema,
  'id?': 'string | null',
  'lastModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'requiredAcknowledgements?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'status?': AlertStatusCodesSchema,
  'subscriptionId?': 'string | null',
  'teamId?': 'string | null',
  'text?': 'string | null',
  'title?': 'string | null',
  '+': 'reject',
})

export type OverviewAlertSchema = typeof OverviewAlertSchema.infer

export const OverviewAlertPagedResultsPublicSchema = type({
  'continuationToken?': PagedResultsPublicContinuationTokenSchema,
  'hasMore?': 'boolean',
  'results?': type(type(OverviewAlertSchema).array()).or('null'),
  '+': 'reject',
})

export type OverviewAlertPagedResultsPublicSchema =
  typeof OverviewAlertPagedResultsPublicSchema.infer

export const OverviewEventSchema = type({
  'acknowledgedAlerts?': 'string[] | null',
  'alertId?': 'string | null',
  'categoryId?': 'string | null',
  'closedAlerts?': 'string[] | null',
  'creationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'eventSourceType?': EventSourceTypesSchema,
  'eventStatus?': EventStatusCodesSchema,
  'id?': 'string | null',
  'lastModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'severity?': EventSeveritiesSchema,
  'teamId?': 'string | null',
  'text?': 'string | null',
  'title?': 'string | null',
  '+': 'reject',
})

export type OverviewEventSchema = typeof OverviewEventSchema.infer

export const OverviewEventPagedResultsPublicSchema = type({
  'continuationToken?': PagedResultsPublicContinuationTokenSchema,
  'hasMore?': 'boolean',
  'results?': type(type(OverviewEventSchema).array()).or('null'),
  '+': 'reject',
})

export type OverviewEventPagedResultsPublicSchema =
  typeof OverviewEventPagedResultsPublicSchema.infer

export const PrepaidBalanceInfoSchema = type({
  'balance?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'latestTopUp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'pendingTransaction?': 'boolean',
  '+': 'reject',
})

export type PrepaidBalanceInfoSchema = typeof PrepaidBalanceInfoSchema.infer

export const PrepaidSettingsInfoSchema = type({
  'topUpAmount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'topUpEnabled?': 'boolean',
  'topUpLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type PrepaidSettingsInfoSchema = typeof PrepaidSettingsInfoSchema.infer

export const PrepaidTransactionInfoSchema = type({
  'autoTopUpId?': 'string | null',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'createdBy?': 'string | null',
  'credits?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'currency?': 'string | null',
  'modified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'packageCode?': 'string | null',
  'status?': 'string | null',
  'statusCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'subscriptionId?': 'string | null',
  'transactionId?': 'string | null',
  '+': 'reject',
})

export type PrepaidTransactionInfoSchema = typeof PrepaidTransactionInfoSchema.infer

export const RaiseAlertInfoSchema = type({
  'attachments?': type(type(AlertAttachmentSchema).array()).or('null'),
  'category?': 'string | null',
  'externalId?': 'string | null',
  'flags?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'parameters?': type(type(EventParameterInfoSchema).array()).or('null'),
  'severity?': AlertSeveritiesSchema,
  'text?': 'string | null',
  'title?': 'string | null',
  '+': 'reject',
})

export type RaiseAlertInfoSchema = typeof RaiseAlertInfoSchema.infer

export const ScheduleInfoSchema = type({
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'string | null',
  'options?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'userId?': 'string | null',
  '+': 'reject',
})

export type ScheduleInfoSchema = typeof ScheduleInfoSchema.infer

export const ScriptInstanceCustomUserDataSchema = type({
  'customScriptDescription?': 'string | null',
  'customScriptName?': 'string | null',
  'instanceId?': 'string | null',
  'scriptId?': 'string | null',
  '+': 'reject',
})

export type ScriptInstanceCustomUserDataSchema = typeof ScriptInstanceCustomUserDataSchema.infer

export const ScriptInstanceInfoRuntimeStatusSchema = type('0 | 1 | 2 | 3 | -1')

export type ScriptInstanceInfoRuntimeStatusSchema =
  typeof ScriptInstanceInfoRuntimeStatusSchema.infer

export const ScriptInstanceInfoRuntimeInformationModelSchema = type({
  'status?': ScriptInstanceInfoRuntimeStatusSchema,
  'statusMessage?': 'string | null',
  '+': 'reject',
})

export type ScriptInstanceInfoRuntimeInformationModelSchema =
  typeof ScriptInstanceInfoRuntimeInformationModelSchema.infer

export const ScriptInstanceDetailsSchema = type({
  'config?': 'unknown | null',
  'customScriptDescription?': 'string | null',
  'customScriptName?': 'string | null',
  'enabled?': 'boolean',
  'eventPattern?': 'unknown | null',
  'instanceId?': 'string | null',
  'lastModified?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'runtimeInformation?': ScriptInstanceInfoRuntimeInformationModelSchema,
  'scriptId?': 'string | null',
  'scriptName?': 'string | null',
  'subscriptionId?': 'string | null',
  'teamId?': 'string | null',
  '+': 'reject',
})

export type ScriptInstanceDetailsSchema = typeof ScriptInstanceDetailsSchema.infer

export const StringItemsWrapperSchema = type({ 'items?': 'string[] | null', '+': 'reject' })

export type StringItemsWrapperSchema = typeof StringItemsWrapperSchema.infer

export const SubscriptionFeatureSchema = type({
  'name?': 'string | null',
  'type?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'value?': 'string | null',
  '+': 'reject',
})

export type SubscriptionFeatureSchema = typeof SubscriptionFeatureSchema.infer

export const SubscriptionInfoSchema = type({
  'branchId?': 'string | null',
  'country?': 'string | null',
  'currency?': 'string | null',
  'externalAccountId?': 'string | null',
  'id?': 'string | null',
  'name?': 'string | null',
  'nextBilling?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'ownerId?': 'string | null',
  'planCode?': 'string | null',
  'planState?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'referralEnabled?': 'boolean',
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SubscriptionInfoSchema = typeof SubscriptionInfoSchema.infer

export const SubscriptionProfileSchema = type({ 'name?': 'string | null', '+': 'reject' })

export type SubscriptionProfileSchema = typeof SubscriptionProfileSchema.infer

export const TeamDutySummaryInfoSchema = type({
  'dutyAssistEnabled?': 'boolean',
  'dutySummaries?': type(type(DutySummaryInfoSchema).array()).or('null'),
  '+': 'reject',
})

export type TeamDutySummaryInfoSchema = typeof TeamDutySummaryInfoSchema.infer

export const TeamInfoSchema = type({
  'id?': 'string | null',
  'memberIds?': 'string[] | null',
  'name?': 'string | null',
  'subscriptionId?': 'string | null',
  'timezone?': 'string | null',
  '+': 'reject',
})

export type TeamInfoSchema = typeof TeamInfoSchema.infer

export const TeamProfileSchema = type({ 'name?': 'string | null', '+': 'reject' })

export type TeamProfileSchema = typeof TeamProfileSchema.infer

export const TeamSetupProgressSchema = type({
  'completedSteps?': 'string[] | null',
  'teamId?': 'string | null',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type TeamSetupProgressSchema = typeof TeamSetupProgressSchema.infer

export const UpdatePasswordInfoSchema = type({
  'currentPassword?': 'string | null',
  'newPassword?': 'string | null',
  '+': 'reject',
})

export type UpdatePasswordInfoSchema = typeof UpdatePasswordInfoSchema.infer

export const UserDutyInfoSchema = type({
  'lastStatusChange?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'onDuty?': 'boolean',
  'onManagerDuty?': 'boolean',
  'overdue?': 'boolean',
  '+': 'reject',
})

export type UserDutyInfoSchema = typeof UserDutyInfoSchema.infer

export const UserImageSchema = type({
  'content?': 'string | null',
  'contentDisposition?': 'string | null',
  'contentEncoding?': 'string | null',
  'contentType?': 'string | null',
  'lastModified?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'name?': 'string | null',
  '+': 'reject',
})

export type UserImageSchema = typeof UserImageSchema.infer

export const UserInfoSchema = type({
  'colorIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'contactAddresses?': type(type(ContactAddressInfoSchema).array()).or('null'),
  'dutyInfo?': UserDutyInfoSchema,
  'id?': 'string | null',
  'isDeactivated?': 'boolean',
  'isInvite?': 'boolean',
  'mail?': 'string | null',
  'name?': 'string | null',
  'roleId?': 'string | null',
  'subscriptionId?': 'string | null',
  'timeZone?': 'string | null',
  'userImageLastModified?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type UserInfoSchema = typeof UserInfoSchema.infer

export const UserInvitationInfoSchema = type({
  'inviterId?': 'string | null',
  'userMail?': 'string | null',
  '+': 'reject',
})

export type UserInvitationInfoSchema = typeof UserInvitationInfoSchema.infer

export const UserInvitationResultSchema = type({
  'errorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'errorMessage?': 'string | null',
  'invitedUser?': InvitedUserInfoSchema,
  'success?': 'boolean',
  '+': 'reject',
})

export type UserInvitationResultSchema = typeof UserInvitationResultSchema.infer

export const UserInviteSchema = type({
  'email?': 'string | null',
  'roleId?': 'string | null',
  '+': 'reject',
})

export type UserInviteSchema = typeof UserInviteSchema.infer

export const UserLicenseInfoSchema = type({
  'currentUsers?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isFree?': 'boolean',
  'isTrial?': 'boolean',
  'licensedUsers?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'planCode?': 'string | null',
  '+': 'reject',
})

export type UserLicenseInfoSchema = typeof UserLicenseInfoSchema.infer

export const UserMembershipSchema = type({
  'isValid?': 'boolean',
  'roleId?': 'string | null',
  'teamId?': 'string | null',
  '+': 'reject',
})

export type UserMembershipSchema = typeof UserMembershipSchema.infer

export const UserProfileSchema = type({ 'name?': 'string | null', '+': 'reject' })

export type UserProfileSchema = typeof UserProfileSchema.infer

export const UserSetupProgressSchema = type({
  'completedSteps?': 'string[] | null',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'userId?': 'string | null',
  '+': 'reject',
})

export type UserSetupProgressSchema = typeof UserSetupProgressSchema.infer

export const UsersInvitationSchema = type({
  'inviterId?': 'string | null',
  'invites?': type(type(UserInviteSchema).array()).or('null'),
  '+': 'reject',
})

export type UsersInvitationSchema = typeof UsersInvitationSchema.infer

export const WebhookBaseInfoSchema = type({
  'externalAddress?': 'string | null',
  'name?': 'string | null',
  'teamId?': 'string | null',
  '+': 'reject',
})

export type WebhookBaseInfoSchema = typeof WebhookBaseInfoSchema.infer

export const WebhookInfoSchema = type({
  'enabled?': 'boolean',
  'externalAddress?': 'string | null',
  'id?': 'string | null',
  'name?': 'string | null',
  'subscriptionId?': 'string | null',
  'teamId?': 'string | null',
  '+': 'reject',
})

export type WebhookInfoSchema = typeof WebhookInfoSchema.infer
