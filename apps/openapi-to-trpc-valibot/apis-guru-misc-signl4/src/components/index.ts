import * as v from 'valibot'

export const AlertAnnotationInfoSchema = v.partial(
  v.strictObject({
    annotationType: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    id: v.nullable(v.string()),
    text: v.nullable(v.string()),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    userId: v.nullable(v.string()),
  }),
)

export type AlertAnnotationInfoSchema = v.InferOutput<typeof AlertAnnotationInfoSchema>

export const EncodingSchema = v.union([v.literal(0), v.literal(1)])

export type EncodingSchema = v.InferOutput<typeof EncodingSchema>

export const AlertAttachmentSchema = v.partial(
  v.strictObject({
    content: v.nullable(v.string()),
    contentType: v.nullable(v.string()),
    encoding: EncodingSchema,
    id: v.nullable(v.string()),
    name: v.nullable(v.string()),
  }),
)

export type AlertAttachmentSchema = v.InferOutput<typeof AlertAttachmentSchema>

export const AlertAttachmentInfoSchema = v.partial(
  v.strictObject({
    contentType: v.nullable(v.string()),
    id: v.nullable(v.string()),
    name: v.nullable(v.string()),
  }),
)

export type AlertAttachmentInfoSchema = v.InferOutput<typeof AlertAttachmentInfoSchema>

export const AlertAuditReportFileInfoSchema = v.partial(v.strictObject({}))

export type AlertAuditReportFileInfoSchema = v.InferOutput<typeof AlertAuditReportFileInfoSchema>

export const AlertCountsSchema = v.partial(
  v.strictObject({
    acked: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    closed: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    end: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastModified: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    start: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    unhandled: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type AlertCountsSchema = v.InferOutput<typeof AlertCountsSchema>

export const AlertDeliveryStatusCodesSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(4),
  v.literal(6),
  v.literal(8),
  v.literal(22),
  v.literal(24),
  v.literal(26),
  v.literal(30),
  v.literal(31),
])

export type AlertDeliveryStatusCodesSchema = v.InferOutput<typeof AlertDeliveryStatusCodesSchema>

export const UserDeliveryStatusInfoCodesSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(4),
  v.literal(6),
  v.literal(8),
  v.literal(24),
  v.literal(26),
  v.literal(30),
  v.literal(31),
  v.literal(32),
])

export type UserDeliveryStatusInfoCodesSchema = v.InferOutput<
  typeof UserDeliveryStatusInfoCodesSchema
>

export const UserDeliveryStatusInfoSchema = v.partial(
  v.strictObject({ statusCode: UserDeliveryStatusInfoCodesSchema, userId: v.nullable(v.string()) }),
)

export type UserDeliveryStatusInfoSchema = v.InferOutput<typeof UserDeliveryStatusInfoSchema>

export const AlertDeliveryStatusInfoSchema = v.partial(
  v.strictObject({
    statusCode: AlertDeliveryStatusCodesSchema,
    users: v.nullable(v.array(UserDeliveryStatusInfoSchema)),
  }),
)

export type AlertDeliveryStatusInfoSchema = v.InferOutput<typeof AlertDeliveryStatusInfoSchema>

export const AlertFilterActionsSchema = v.union([v.literal(0), v.literal(1), v.literal(2)])

export type AlertFilterActionsSchema = v.InferOutput<typeof AlertFilterActionsSchema>

export const AlertFilterModesSchema = v.union([v.literal(0), v.literal(1)])

export type AlertFilterModesSchema = v.InferOutput<typeof AlertFilterModesSchema>

export const PagedResultsPublicContinuationTokenSchema = v.partial(
  v.strictObject({
    nextPartitionKey: v.nullable(v.string()),
    nextRowKey: v.nullable(v.string()),
    nextTableName: v.nullable(v.string()),
  }),
)

export type PagedResultsPublicContinuationTokenSchema = v.InferOutput<
  typeof PagedResultsPublicContinuationTokenSchema
>

export const AlertStatusCodesSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(4),
  v.literal(8),
  v.literal(16),
  v.literal(32),
])

export type AlertStatusCodesSchema = v.InferOutput<typeof AlertStatusCodesSchema>

export const AlertFilterPublicSchema = v.partial(
  v.strictObject({
    alertIds: v.nullable(v.array(v.string())),
    alertsAfterId: v.nullable(v.string()),
    categoryIds: v.nullable(v.array(v.string())),
    continuationToken: PagedResultsPublicContinuationTokenSchema,
    maxCreationDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    minCreationDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    modifiedSince: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    showPersonalHiddenCategories: v.boolean(),
    statusCodes: AlertStatusCodesSchema,
    teamId: v.nullable(v.string()),
    textToSearch: v.nullable(v.string()),
  }),
)

export type AlertFilterPublicSchema = v.InferOutput<typeof AlertFilterPublicSchema>

export const AlertHistoryInfoUserEntryTypeSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
  v.literal(4),
  v.literal(5),
  v.literal(6),
  v.literal(7),
])

export type AlertHistoryInfoUserEntryTypeSchema = v.InferOutput<
  typeof AlertHistoryInfoUserEntryTypeSchema
>

export const AlertHistoryInfoEntrySchema = v.partial(
  v.strictObject({
    id: v.nullable(v.string()),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    type: AlertHistoryInfoUserEntryTypeSchema,
    userId: v.nullable(v.string()),
  }),
)

export type AlertHistoryInfoEntrySchema = v.InferOutput<typeof AlertHistoryInfoEntrySchema>

export const AlertHistoryInfoDetailedSchema = v.partial(
  v.strictObject({
    acknowledged: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    acknowledgedgements: v.nullable(v.array(v.string())),
    closed: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    closedBy: v.nullable(v.string()),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    historyEntries: v.nullable(v.array(AlertHistoryInfoEntrySchema)),
  }),
)

export type AlertHistoryInfoDetailedSchema = v.InferOutput<typeof AlertHistoryInfoDetailedSchema>

export const EventSourceTypesSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
  v.literal(4),
  v.literal(5),
])

export type EventSourceTypesSchema = v.InferOutput<typeof EventSourceTypesSchema>

export const EventParameterTypesSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
  v.literal(4),
  v.literal(5),
  v.literal(6),
  v.literal(7),
  v.literal(8),
  v.literal(9),
  v.literal(10),
  v.literal(11),
  v.literal(12),
  v.literal(13),
  v.literal(14),
  v.literal(15),
  v.literal(16),
  v.literal(17),
  v.literal(100),
])

export type EventParameterTypesSchema = v.InferOutput<typeof EventParameterTypesSchema>

export const EventParameterInfoSchema = v.partial(
  v.strictObject({
    name: v.nullable(v.string()),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    type: EventParameterTypesSchema,
    value: v.nullable(v.string()),
  }),
)

export type EventParameterInfoSchema = v.InferOutput<typeof EventParameterInfoSchema>

export const AlertSeveritiesSchema = v.union([v.literal(0), v.literal(1), v.literal(2)])

export type AlertSeveritiesSchema = v.InferOutput<typeof AlertSeveritiesSchema>

export const AlertInfoSchema = v.partial(
  v.strictObject({
    annotations: v.nullable(v.array(AlertAnnotationInfoSchema)),
    attachments: v.nullable(v.array(AlertAttachmentSchema)),
    category: v.nullable(v.string()),
    categoryId: v.nullable(v.string()),
    eventId: v.nullable(v.string()),
    eventSourceId: v.nullable(v.string()),
    eventSourceType: EventSourceTypesSchema,
    flags: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    history: AlertHistoryInfoDetailedSchema,
    id: v.nullable(v.string()),
    lastModified: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    parameters: v.nullable(v.array(EventParameterInfoSchema)),
    severity: AlertSeveritiesSchema,
    status: AlertStatusCodesSchema,
    subscriptionId: v.nullable(v.string()),
    teamId: v.nullable(v.string()),
    text: v.nullable(v.string()),
    title: v.nullable(v.string()),
  }),
)

export type AlertInfoSchema = v.InferOutput<typeof AlertInfoSchema>

export const AlertNotificationInfoChannelTypeSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(4),
  v.literal(8),
  v.literal(16),
])

export type AlertNotificationInfoChannelTypeSchema = v.InferOutput<
  typeof AlertNotificationInfoChannelTypeSchema
>

export const AlertNotificationInfoMessageStatusSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
  v.literal(4),
  v.literal(5),
  v.literal(6),
  v.literal(7),
  v.literal(8),
  v.literal(9),
  v.literal(10),
])

export type AlertNotificationInfoMessageStatusSchema = v.InferOutput<
  typeof AlertNotificationInfoMessageStatusSchema
>

export const AlertNotificationInfoUserStatusSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
  v.literal(4),
  v.literal(5),
  v.literal(6),
])

export type AlertNotificationInfoUserStatusSchema = v.InferOutput<
  typeof AlertNotificationInfoUserStatusSchema
>

export const AlertNotificationInfoSchema = v.partial(
  v.strictObject({
    address: v.nullable(v.string()),
    channelType: AlertNotificationInfoChannelTypeSchema,
    deviceName: v.nullable(v.string()),
    lastUpdate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    messageStatus: AlertNotificationInfoMessageStatusSchema,
    userId: v.nullable(v.string()),
    userStatus: AlertNotificationInfoUserStatusSchema,
  }),
)

export type AlertNotificationInfoSchema = v.InferOutput<typeof AlertNotificationInfoSchema>

export const AlertReportSchema = v.partial(
  v.strictObject({
    last24Hours: AlertCountsSchema,
    subscriptionId: v.nullable(v.string()),
    teamCurrentDuty: AlertCountsSchema,
    teamId: v.nullable(v.string()),
    teamLastDuty: AlertCountsSchema,
    userId: v.nullable(v.string()),
    userLastDutyChange: AlertCountsSchema,
  }),
)

export type AlertReportSchema = v.InferOutput<typeof AlertReportSchema>

export const AlertResponseModesSchema = v.union([v.literal(2), v.literal(4)])

export type AlertResponseModesSchema = v.InferOutput<typeof AlertResponseModesSchema>

export const TeamCategoryOptOutModesSchema = v.union([v.literal(0), v.literal(1), v.literal(2)])

export type TeamCategoryOptOutModesSchema = v.InferOutput<typeof TeamCategoryOptOutModesSchema>

export const PersistentNotificationModesSchema = v.union([v.literal(0), v.literal(1)])

export type PersistentNotificationModesSchema = v.InferOutput<
  typeof PersistentNotificationModesSchema
>

export const AlertSettingsSchema = v.partial(
  v.strictObject({
    filterAction: AlertFilterActionsSchema,
    filterMode: AlertFilterModesSchema,
    optOutMode: TeamCategoryOptOutModesSchema,
    persistentNotificicationMode: PersistentNotificationModesSchema,
    responseMode: AlertResponseModesSchema,
    responseTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AlertSettingsSchema = v.InferOutput<typeof AlertSettingsSchema>

export const CategoryAugmentationTypeSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
])

export type CategoryAugmentationTypeSchema = v.InferOutput<typeof CategoryAugmentationTypeSchema>

export const CategoryAugmentationSchema = v.partial(
  v.strictObject({
    enabled: v.boolean(),
    name: v.nullable(v.string()),
    type: CategoryAugmentationTypeSchema,
    value: v.nullable(v.string()),
  }),
)

export type CategoryAugmentationSchema = v.InferOutput<typeof CategoryAugmentationSchema>

export const KeywordMatchingTypeSchema = v.union([v.literal(0), v.literal(1)])

export type KeywordMatchingTypeSchema = v.InferOutput<typeof KeywordMatchingTypeSchema>

export const CategoryInfoOptionsSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(4),
  v.literal(8),
])

export type CategoryInfoOptionsSchema = v.InferOutput<typeof CategoryInfoOptionsSchema>

export const CategoryInfoSchema = v.partial(
  v.strictObject({
    augmentations: v.nullable(v.array(CategoryAugmentationSchema)),
    color: v.nullable(v.string()),
    id: v.nullable(v.string()),
    imageName: v.nullable(v.string()),
    isDefault: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    keywordMatching: KeywordMatchingTypeSchema,
    keywords: v.nullable(v.array(v.string())),
    lastMatch: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    name: v.nullable(v.string()),
    options: CategoryInfoOptionsSchema,
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type CategoryInfoSchema = v.InferOutput<typeof CategoryInfoSchema>

export const CategoryMetricsSchema = v.partial(
  v.strictObject({
    categoryId: v.nullable(v.string()),
    last24Hours: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lastAlert: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    subscriberCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type CategoryMetricsSchema = v.InferOutput<typeof CategoryMetricsSchema>

export const CategorySubscriptionStatusSchema = v.union([v.literal(0), v.literal(1), v.literal(2)])

export type CategorySubscriptionStatusSchema = v.InferOutput<
  typeof CategorySubscriptionStatusSchema
>

export const CategorySubscriptionInfoSchema = v.partial(
  v.strictObject({ status: CategorySubscriptionStatusSchema, userId: v.nullable(v.string()) }),
)

export type CategorySubscriptionInfoSchema = v.InferOutput<typeof CategorySubscriptionInfoSchema>

export const StatusChangeScopeSchema = v.union([v.literal(0), v.literal(1), v.literal(2)])

export type StatusChangeScopeSchema = v.InferOutput<typeof StatusChangeScopeSchema>

export const ChangeAlertStatusFilterInfoSchema = v.partial(
  v.strictObject({
    categoryIds: v.nullable(v.array(v.string())),
    maxDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    minDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    scope: StatusChangeScopeSchema,
    teamIds: v.nullable(v.array(v.string())),
  }),
)

export type ChangeAlertStatusFilterInfoSchema = v.InferOutput<
  typeof ChangeAlertStatusFilterInfoSchema
>

export const ChangeAlertStatusInfoSchema = v.partial(
  v.strictObject({ description: v.nullable(v.string()), userId: v.nullable(v.string()) }),
)

export type ChangeAlertStatusInfoSchema = v.InferOutput<typeof ChangeAlertStatusInfoSchema>

export const ChangeAlertStatusMultipleInfoSchema = v.partial(
  v.strictObject({
    alertIds: v.nullable(v.array(v.string())),
    description: v.nullable(v.string()),
    userId: v.nullable(v.string()),
  }),
)

export type ChangeAlertStatusMultipleInfoSchema = v.InferOutput<
  typeof ChangeAlertStatusMultipleInfoSchema
>

export const ChannelPriceInfoSchema = v.partial(
  v.strictObject({
    smsPerMessage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    voicePerMinute: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type ChannelPriceInfoSchema = v.InferOutput<typeof ChannelPriceInfoSchema>

export const ChannelTypesSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(4),
  v.literal(8),
  v.literal(16),
])

export type ChannelTypesSchema = v.InferOutput<typeof ChannelTypesSchema>

export const DeviceTypeSchema = v.union([v.literal(0), v.literal(1), v.literal(2)])

export type DeviceTypeSchema = v.InferOutput<typeof DeviceTypeSchema>

export const DeviceSchema = v.partial(
  v.strictObject({
    appVersion: v.nullable(v.string()),
    deviceId: v.nullable(v.string()),
    name: v.nullable(v.string()),
    osVersion: v.nullable(v.string()),
    ringtone: v.nullable(v.string()),
    ringtoneDisabled: v.boolean(),
    type: DeviceTypeSchema,
  }),
)

export type DeviceSchema = v.InferOutput<typeof DeviceSchema>

export const ContactAddressInfoSchema = v.partial(
  v.strictObject({
    address: v.nullable(v.string()),
    channel: ChannelTypesSchema,
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    device: DeviceSchema,
    id: v.nullable(v.string()),
    lastUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    options: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    userId: v.nullable(v.string()),
  }),
)

export type ContactAddressInfoSchema = v.InferOutput<typeof ContactAddressInfoSchema>

export const DeleteRangeInfoSchema = v.partial(
  v.strictObject({
    from: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    to: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type DeleteRangeInfoSchema = v.InferOutput<typeof DeleteRangeInfoSchema>

export const DutyAuditReportFileInfoSchema = v.partial(v.strictObject({}))

export type DutyAuditReportFileInfoSchema = v.InferOutput<typeof DutyAuditReportFileInfoSchema>

export const DutySummaryInfoSchema = v.partial(
  v.strictObject({
    dutyEnd: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dutyId: v.nullable(v.string()),
    dutyStart: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
)

export type DutySummaryInfoSchema = v.InferOutput<typeof DutySummaryInfoSchema>

export const ErrorResponseContentBaseSchema = v.partial(
  v.strictObject({ details: v.nullable(v.string()), message: v.nullable(v.string()) }),
)

export type ErrorResponseContentBaseSchema = v.InferOutput<typeof ErrorResponseContentBaseSchema>

export const ErrorResponseContentSchema = v.partial(
  v.strictObject({
    code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    details: v.nullable(v.string()),
    errors: v.nullable(v.array(ErrorResponseContentBaseSchema)),
    message: v.nullable(v.string()),
    requestId: v.nullable(v.string()),
  }),
)

export type ErrorResponseContentSchema = v.InferOutput<typeof ErrorResponseContentSchema>

export const EventStatusCodesSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
  v.literal(4),
  v.literal(5),
  v.literal(6),
  v.literal(1000),
])

export type EventStatusCodesSchema = v.InferOutput<typeof EventStatusCodesSchema>

export const EventFilterSchema = v.partial(
  v.strictObject({
    continuationToken: PagedResultsPublicContinuationTokenSchema,
    eventStatusCode: EventStatusCodesSchema,
    maxCreationDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    minCreationDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    modifiedSince: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    teamId: v.nullable(v.string()),
    textToSearch: v.nullable(v.string()),
  }),
)

export type EventFilterSchema = v.InferOutput<typeof EventFilterSchema>

export const EventSeveritiesSchema = v.union([v.literal(0), v.literal(1), v.literal(2)])

export type EventSeveritiesSchema = v.InferOutput<typeof EventSeveritiesSchema>

export const EventSourceEndpointTypesSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
])

export type EventSourceEndpointTypesSchema = v.InferOutput<typeof EventSourceEndpointTypesSchema>

export const EventSourceEndpointInfoSchema = v.partial(
  v.strictObject({
    address: v.nullable(v.string()),
    groupId: v.nullable(v.string()),
    lastEventRaised: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    subscriptionId: v.nullable(v.string()),
    teamId: v.nullable(v.string()),
    type: EventSourceEndpointTypesSchema,
  }),
)

export type EventSourceEndpointInfoSchema = v.InferOutput<typeof EventSourceEndpointInfoSchema>

export const ScriptDescriptionDataSchema = v.partial(
  v.strictObject({
    description: v.nullable(v.string()),
    name: v.nullable(v.string()),
    scriptType: v.nullable(v.string()),
    shortDescription: v.nullable(v.string()),
  }),
)

export type ScriptDescriptionDataSchema = v.InferOutput<typeof ScriptDescriptionDataSchema>

export const ScriptLocalizationDetailSchema = v.partial(
  v.strictObject({
    configMetadata: v.nullable(v.any()),
    data: ScriptDescriptionDataSchema,
    language: v.nullable(v.string()),
  }),
)

export type ScriptLocalizationDetailSchema = v.InferOutput<typeof ScriptLocalizationDetailSchema>

export const InventoryScriptInfoSchema = v.partial(
  v.strictObject({
    config: v.nullable(v.any()),
    data: ScriptDescriptionDataSchema,
    eventPattern: v.nullable(v.any()),
    scriptId: v.nullable(v.string()),
    scriptLocalizationDetails: v.nullable(v.array(ScriptLocalizationDetailSchema)),
    scriptName: v.nullable(v.string()),
    visibility: v.nullable(v.string()),
  }),
)

export type InventoryScriptInfoSchema = v.InferOutput<typeof InventoryScriptInfoSchema>

export const InvitedUserInfoSchema = v.partial(
  v.strictObject({
    id: v.nullable(v.string()),
    isInvite: v.boolean(),
    mail: v.nullable(v.string()),
    name: v.nullable(v.string()),
    roleId: v.nullable(v.string()),
  }),
)

export type InvitedUserInfoSchema = v.InferOutput<typeof InvitedUserInfoSchema>

export const OverviewAlertSchema = v.partial(
  v.strictObject({
    alertDeliveryStatus: AlertDeliveryStatusInfoSchema,
    annotations: v.nullable(v.array(AlertAnnotationInfoSchema)),
    categoryId: v.nullable(v.string()),
    eventId: v.nullable(v.string()),
    flags: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    historyDetailed: AlertHistoryInfoDetailedSchema,
    id: v.nullable(v.string()),
    lastModified: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    requiredAcknowledgements: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    status: AlertStatusCodesSchema,
    subscriptionId: v.nullable(v.string()),
    teamId: v.nullable(v.string()),
    text: v.nullable(v.string()),
    title: v.nullable(v.string()),
  }),
)

export type OverviewAlertSchema = v.InferOutput<typeof OverviewAlertSchema>

export const OverviewAlertPagedResultsPublicSchema = v.partial(
  v.strictObject({
    continuationToken: PagedResultsPublicContinuationTokenSchema,
    hasMore: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    results: v.nullable(v.array(OverviewAlertSchema)),
  }),
)

export type OverviewAlertPagedResultsPublicSchema = v.InferOutput<
  typeof OverviewAlertPagedResultsPublicSchema
>

export const OverviewEventSchema = v.partial(
  v.strictObject({
    acknowledgedAlerts: v.nullable(v.array(v.string())),
    alertId: v.nullable(v.string()),
    categoryId: v.nullable(v.string()),
    closedAlerts: v.nullable(v.array(v.string())),
    creationTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    eventSourceType: EventSourceTypesSchema,
    eventStatus: EventStatusCodesSchema,
    id: v.nullable(v.string()),
    lastModified: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    severity: EventSeveritiesSchema,
    teamId: v.nullable(v.string()),
    text: v.nullable(v.string()),
    title: v.nullable(v.string()),
  }),
)

export type OverviewEventSchema = v.InferOutput<typeof OverviewEventSchema>

export const OverviewEventPagedResultsPublicSchema = v.partial(
  v.strictObject({
    continuationToken: PagedResultsPublicContinuationTokenSchema,
    hasMore: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    results: v.nullable(v.array(OverviewEventSchema)),
  }),
)

export type OverviewEventPagedResultsPublicSchema = v.InferOutput<
  typeof OverviewEventPagedResultsPublicSchema
>

export const PrepaidBalanceInfoSchema = v.partial(
  v.strictObject({
    balance: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    latestTopUp: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    pendingTransaction: v.boolean(),
  }),
)

export type PrepaidBalanceInfoSchema = v.InferOutput<typeof PrepaidBalanceInfoSchema>

export const PrepaidSettingsInfoSchema = v.partial(
  v.strictObject({
    topUpAmount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    topUpEnabled: v.boolean(),
    topUpLimit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PrepaidSettingsInfoSchema = v.InferOutput<typeof PrepaidSettingsInfoSchema>

export const PrepaidTransactionInfoSchema = v.partial(
  v.strictObject({
    autoTopUpId: v.nullable(v.string()),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdBy: v.nullable(v.string()),
    credits: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    currency: v.nullable(v.string()),
    modified: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    packageCode: v.nullable(v.string()),
    status: v.nullable(v.string()),
    statusCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    subscriptionId: v.nullable(v.string()),
    transactionId: v.nullable(v.string()),
  }),
)

export type PrepaidTransactionInfoSchema = v.InferOutput<typeof PrepaidTransactionInfoSchema>

export const RaiseAlertInfoSchema = v.partial(
  v.strictObject({
    attachments: v.nullable(v.array(AlertAttachmentSchema)),
    category: v.nullable(v.string()),
    externalId: v.nullable(v.string()),
    flags: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    parameters: v.nullable(v.array(EventParameterInfoSchema)),
    severity: AlertSeveritiesSchema,
    text: v.nullable(v.string()),
    title: v.nullable(v.string()),
  }),
)

export type RaiseAlertInfoSchema = v.InferOutput<typeof RaiseAlertInfoSchema>

export const ScheduleInfoSchema = v.partial(
  v.strictObject({
    end: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.nullable(v.string()),
    options: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    userId: v.nullable(v.string()),
  }),
)

export type ScheduleInfoSchema = v.InferOutput<typeof ScheduleInfoSchema>

export const ScriptInstanceCustomUserDataSchema = v.partial(
  v.strictObject({
    customScriptDescription: v.nullable(v.string()),
    customScriptName: v.nullable(v.string()),
    instanceId: v.nullable(v.string()),
    scriptId: v.nullable(v.string()),
  }),
)

export type ScriptInstanceCustomUserDataSchema = v.InferOutput<
  typeof ScriptInstanceCustomUserDataSchema
>

export const ScriptInstanceInfoRuntimeStatusSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
  v.literal(-1),
])

export type ScriptInstanceInfoRuntimeStatusSchema = v.InferOutput<
  typeof ScriptInstanceInfoRuntimeStatusSchema
>

export const ScriptInstanceInfoRuntimeInformationModelSchema = v.partial(
  v.strictObject({
    status: ScriptInstanceInfoRuntimeStatusSchema,
    statusMessage: v.nullable(v.string()),
  }),
)

export type ScriptInstanceInfoRuntimeInformationModelSchema = v.InferOutput<
  typeof ScriptInstanceInfoRuntimeInformationModelSchema
>

export const ScriptInstanceDetailsSchema = v.partial(
  v.strictObject({
    config: v.nullable(v.any()),
    customScriptDescription: v.nullable(v.string()),
    customScriptName: v.nullable(v.string()),
    enabled: v.boolean(),
    eventPattern: v.nullable(v.any()),
    instanceId: v.nullable(v.string()),
    lastModified: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    runtimeInformation: ScriptInstanceInfoRuntimeInformationModelSchema,
    scriptId: v.nullable(v.string()),
    scriptName: v.nullable(v.string()),
    subscriptionId: v.nullable(v.string()),
    teamId: v.nullable(v.string()),
  }),
)

export type ScriptInstanceDetailsSchema = v.InferOutput<typeof ScriptInstanceDetailsSchema>

export const StringItemsWrapperSchema = v.partial(
  v.strictObject({ items: v.nullable(v.array(v.string())) }),
)

export type StringItemsWrapperSchema = v.InferOutput<typeof StringItemsWrapperSchema>

export const SubscriptionFeatureSchema = v.partial(
  v.strictObject({
    name: v.nullable(v.string()),
    type: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    value: v.nullable(v.string()),
  }),
)

export type SubscriptionFeatureSchema = v.InferOutput<typeof SubscriptionFeatureSchema>

export const SubscriptionInfoSchema = v.partial(
  v.strictObject({
    branchId: v.nullable(v.string()),
    country: v.nullable(v.string()),
    currency: v.nullable(v.string()),
    externalAccountId: v.nullable(v.string()),
    id: v.nullable(v.string()),
    name: v.nullable(v.string()),
    nextBilling: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    ownerId: v.nullable(v.string()),
    planCode: v.nullable(v.string()),
    planState: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    referralEnabled: v.boolean(),
    status: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SubscriptionInfoSchema = v.InferOutput<typeof SubscriptionInfoSchema>

export const SubscriptionProfileSchema = v.partial(v.strictObject({ name: v.nullable(v.string()) }))

export type SubscriptionProfileSchema = v.InferOutput<typeof SubscriptionProfileSchema>

export const TeamDutySummaryInfoSchema = v.partial(
  v.strictObject({
    dutyAssistEnabled: v.boolean(),
    dutySummaries: v.nullable(v.array(DutySummaryInfoSchema)),
  }),
)

export type TeamDutySummaryInfoSchema = v.InferOutput<typeof TeamDutySummaryInfoSchema>

export const TeamInfoSchema = v.partial(
  v.strictObject({
    id: v.nullable(v.string()),
    memberIds: v.nullable(v.array(v.string())),
    name: v.nullable(v.string()),
    subscriptionId: v.nullable(v.string()),
    timezone: v.nullable(v.string()),
  }),
)

export type TeamInfoSchema = v.InferOutput<typeof TeamInfoSchema>

export const TeamProfileSchema = v.partial(v.strictObject({ name: v.nullable(v.string()) }))

export type TeamProfileSchema = v.InferOutput<typeof TeamProfileSchema>

export const TeamSetupProgressSchema = v.partial(
  v.strictObject({
    completedSteps: v.nullable(v.array(v.string())),
    teamId: v.nullable(v.string()),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type TeamSetupProgressSchema = v.InferOutput<typeof TeamSetupProgressSchema>

export const UpdatePasswordInfoSchema = v.partial(
  v.strictObject({ currentPassword: v.nullable(v.string()), newPassword: v.nullable(v.string()) }),
)

export type UpdatePasswordInfoSchema = v.InferOutput<typeof UpdatePasswordInfoSchema>

export const UserDutyInfoSchema = v.partial(
  v.strictObject({
    lastStatusChange: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    onDuty: v.boolean(),
    onManagerDuty: v.boolean(),
    overdue: v.boolean(),
  }),
)

export type UserDutyInfoSchema = v.InferOutput<typeof UserDutyInfoSchema>

export const UserImageSchema = v.partial(
  v.strictObject({
    content: v.nullable(v.string()),
    contentDisposition: v.nullable(v.string()),
    contentEncoding: v.nullable(v.string()),
    contentType: v.nullable(v.string()),
    lastModified: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    name: v.nullable(v.string()),
  }),
)

export type UserImageSchema = v.InferOutput<typeof UserImageSchema>

export const UserInfoSchema = v.partial(
  v.strictObject({
    colorIndex: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    contactAddresses: v.nullable(v.array(ContactAddressInfoSchema)),
    dutyInfo: UserDutyInfoSchema,
    id: v.nullable(v.string()),
    isDeactivated: v.boolean(),
    isInvite: v.boolean(),
    mail: v.nullable(v.string()),
    name: v.nullable(v.string()),
    roleId: v.nullable(v.string()),
    subscriptionId: v.nullable(v.string()),
    timeZone: v.nullable(v.string()),
    userImageLastModified: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
)

export type UserInfoSchema = v.InferOutput<typeof UserInfoSchema>

export const UserInvitationInfoSchema = v.partial(
  v.strictObject({ inviterId: v.nullable(v.string()), userMail: v.nullable(v.string()) }),
)

export type UserInvitationInfoSchema = v.InferOutput<typeof UserInvitationInfoSchema>

export const UserInvitationResultSchema = v.partial(
  v.strictObject({
    errorCode: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    errorMessage: v.nullable(v.string()),
    invitedUser: InvitedUserInfoSchema,
    success: v.boolean(),
  }),
)

export type UserInvitationResultSchema = v.InferOutput<typeof UserInvitationResultSchema>

export const UserInviteSchema = v.partial(
  v.strictObject({ email: v.nullable(v.string()), roleId: v.nullable(v.string()) }),
)

export type UserInviteSchema = v.InferOutput<typeof UserInviteSchema>

export const UserLicenseInfoSchema = v.partial(
  v.strictObject({
    currentUsers: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isFree: v.boolean(),
    isTrial: v.boolean(),
    licensedUsers: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    planCode: v.nullable(v.string()),
  }),
)

export type UserLicenseInfoSchema = v.InferOutput<typeof UserLicenseInfoSchema>

export const UserMembershipSchema = v.partial(
  v.strictObject({
    isValid: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    roleId: v.nullable(v.string()),
    teamId: v.nullable(v.string()),
  }),
)

export type UserMembershipSchema = v.InferOutput<typeof UserMembershipSchema>

export const UserProfileSchema = v.partial(v.strictObject({ name: v.nullable(v.string()) }))

export type UserProfileSchema = v.InferOutput<typeof UserProfileSchema>

export const UserSetupProgressSchema = v.partial(
  v.strictObject({
    completedSteps: v.nullable(v.array(v.string())),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    userId: v.nullable(v.string()),
  }),
)

export type UserSetupProgressSchema = v.InferOutput<typeof UserSetupProgressSchema>

export const UsersInvitationSchema = v.partial(
  v.strictObject({
    inviterId: v.nullable(v.string()),
    invites: v.nullable(v.array(UserInviteSchema)),
  }),
)

export type UsersInvitationSchema = v.InferOutput<typeof UsersInvitationSchema>

export const WebhookBaseInfoSchema = v.partial(
  v.strictObject({
    externalAddress: v.nullable(v.string()),
    name: v.nullable(v.string()),
    teamId: v.nullable(v.string()),
  }),
)

export type WebhookBaseInfoSchema = v.InferOutput<typeof WebhookBaseInfoSchema>

export const WebhookInfoSchema = v.partial(
  v.strictObject({
    enabled: v.boolean(),
    externalAddress: v.nullable(v.string()),
    id: v.nullable(v.string()),
    name: v.nullable(v.string()),
    subscriptionId: v.nullable(v.string()),
    teamId: v.nullable(v.string()),
  }),
)

export type WebhookInfoSchema = v.InferOutput<typeof WebhookInfoSchema>
