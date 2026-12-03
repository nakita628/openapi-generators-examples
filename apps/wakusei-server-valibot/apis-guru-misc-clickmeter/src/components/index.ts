import * as v from 'valibot'

export const ApiCoreDtoAccountingConversionOptionsSchema = v.partial(
  v.object({
    hideComCost: v.boolean(),
    hideCost: v.boolean(),
    hideCount: v.boolean(),
    hideParams: v.boolean(),
    hideValue: v.boolean(),
    percentCommission: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    percentValue: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ApiCoreDtoAccountingConversionOptionsSchema = v.InferOutput<
  typeof ApiCoreDtoAccountingConversionOptionsSchema
>

export const ApiCoreDtoAccountingDomainWhitelistEntrySchema = v.partial(
  v.object({ id: v.string(), name: v.string() }),
)

export type ApiCoreDtoAccountingDomainWhitelistEntrySchema = v.InferOutput<
  typeof ApiCoreDtoAccountingDomainWhitelistEntrySchema
>

export const ApiCoreDtoAccountingExtendedGrantsSchema = v.partial(
  v.object({ allowAllGrants: v.boolean(), allowGroupCreation: v.boolean() }),
)

export type ApiCoreDtoAccountingExtendedGrantsSchema = v.InferOutput<
  typeof ApiCoreDtoAccountingExtendedGrantsSchema
>

export const ApiCoreResponsesEntityUriSystemInt64Schema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    uri: v.string(),
  }),
)

export type ApiCoreResponsesEntityUriSystemInt64Schema = v.InferOutput<
  typeof ApiCoreResponsesEntityUriSystemInt64Schema
>

export const ApiCoreDtoGrantsGrantSchema = v.partial(
  v.object({
    DatapointType: v.string(),
    Entity: ApiCoreResponsesEntityUriSystemInt64Schema,
    EntityName: v.string(),
    EntityType: v.string(),
    Type: v.string(),
  }),
)

export type ApiCoreDtoGrantsGrantSchema = v.InferOutput<typeof ApiCoreDtoGrantsGrantSchema>

export const ApiCoreDtoAccountingHitOptionsSchema = v.partial(
  v.object({ hideReferrer: v.boolean() }),
)

export type ApiCoreDtoAccountingHitOptionsSchema = v.InferOutput<
  typeof ApiCoreDtoAccountingHitOptionsSchema
>

export const ApiCoreDtoAccountingGuestSchema = v.partial(
  v.object({
    apiKey: v.string(),
    conversionOptions: ApiCoreDtoAccountingConversionOptionsSchema,
    creationDate: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    currentGrant: ApiCoreDtoGrantsGrantSchema,
    dateFormat: v.string(),
    decimalSeparator: v.string(),
    email: v.string(),
    extendedGrants: ApiCoreDtoAccountingExtendedGrantsSchema,
    groupGrants: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    hitOptions: ApiCoreDtoAccountingHitOptionsSchema,
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    key: v.string(),
    language: v.string(),
    loginCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.string(),
    notes: v.string(),
    numberGroupSeparator: v.string(),
    password: v.string(),
    timeFormat: v.picklist(['AmPm', 'H24']),
    timeZone: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    timeframeMinDate: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    timezonename: v.string(),
    tlGrants: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    tpGrants: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    userName: v.string(),
  }),
)

export type ApiCoreDtoAccountingGuestSchema = v.InferOutput<typeof ApiCoreDtoAccountingGuestSchema>

export const ApiCoreDtoAccountingIpBlacklistEntrySchema = v.partial(
  v.object({ id: v.string(), ip: v.string() }),
)

export type ApiCoreDtoAccountingIpBlacklistEntrySchema = v.InferOutput<
  typeof ApiCoreDtoAccountingIpBlacklistEntrySchema
>

export const ApiCoreDtoAccountingPlanSchema = v.partial(
  v.object({
    allowedPersonalDomains: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    allowedPersonalUrls: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    billingPeriodEnd: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    billingPeriodStart: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    bonusMonthlyEvents: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    maximumDatapoints: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    maximumGuests: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    monthlyEvents: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    price: v.number(),
    profileId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    recurring: v.boolean(),
    recurringPeriod: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    usedDatapoints: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    usedMonthlyEvents: v.pipe(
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

export type ApiCoreDtoAccountingPlanSchema = v.InferOutput<typeof ApiCoreDtoAccountingPlanSchema>

export const ApiCoreDtoAccountingUserSchema = v.partial(
  v.object({
    boGoVal: v.string(),
    bonusClicks: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    companyName: v.string(),
    companyRole: v.string(),
    email: v.string(),
    firstName: v.string(),
    lastName: v.string(),
    phone: v.string(),
    redirectOnly: v.boolean(),
    registrationDate: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    timeframeMinDate: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    timezone: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    timezonename: v.string(),
  }),
)

export type ApiCoreDtoAccountingUserSchema = v.InferOutput<typeof ApiCoreDtoAccountingUserSchema>

export const SystemObjectSchema = v.partial(v.object({}))

export type SystemObjectSchema = v.InferOutput<typeof SystemObjectSchema>

type ApiCoreDtoAggregatedAggregatedResultType = {
  activityDay?: string | undefined
  commissionsCost?: number | undefined
  conversionsCost?: number | undefined
  conversionsValue?: number | undefined
  convertedClicks?: number | undefined
  entityData?: v.InferOutput<typeof SystemObjectSchema> | undefined
  entityId?: string | undefined
  fromDay?: string | undefined
  hourlyBreakDown?: { [key: string]: ApiCoreDtoAggregatedAggregatedResultType } | undefined
  lastHitDate?: string | undefined
  spiderHitsCount?: number | undefined
  toDay?: string | undefined
  totalClicks?: number | undefined
  totalViews?: number | undefined
  uniqueClicks?: number | undefined
  uniqueConversions?: number | undefined
  uniqueViews?: number | undefined
}

export const ApiCoreDtoAggregatedAggregatedResultSchema: v.GenericSchema<ApiCoreDtoAggregatedAggregatedResultType> =
  v.partial(
    v.object({
      activityDay: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      commissionsCost: v.number(),
      conversionsCost: v.number(),
      conversionsValue: v.number(),
      convertedClicks: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      entityData: SystemObjectSchema,
      entityId: v.string(),
      fromDay: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      hourlyBreakDown: v.record(
        v.string(),
        v.lazy(() => ApiCoreDtoAggregatedAggregatedResultSchema),
      ),
      lastHitDate: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      spiderHitsCount: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      toDay: v.pipe(
        v.string(),
        v.description(' (A date in "YmdHis" format)'),
        v.metadata({ examples: ['20120203120530'] }),
      ),
      totalClicks: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      totalViews: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      uniqueClicks: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      uniqueConversions: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      uniqueViews: v.pipe(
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

export type ApiCoreDtoAggregatedAggregatedResultSchema = v.InferOutput<
  typeof ApiCoreDtoAggregatedAggregatedResultSchema
>

export const ApiCoreDtoAggregatedAggregatedSummaryResultSchema = v.partial(
  v.object({
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    offset: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    result: v.array(ApiCoreDtoAggregatedAggregatedResultSchema),
  }),
)

export type ApiCoreDtoAggregatedAggregatedSummaryResultSchema = v.InferOutput<
  typeof ApiCoreDtoAggregatedAggregatedSummaryResultSchema
>

export const ApiCoreDtoClickStreamHitBrowserInfoSchema = v.partial(
  v.object({
    browserType: v.string(),
    familyId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    familyName: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
  }),
)

export type ApiCoreDtoClickStreamHitBrowserInfoSchema = v.InferOutput<
  typeof ApiCoreDtoClickStreamHitBrowserInfoSchema
>

export const ApiCoreDtoClickStreamHitConversionInfoSchema = v.partial(
  v.object({
    accessTime: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    comcost: v.number(),
    cost: v.number(),
    date: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    deleted: v.boolean(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    parameter: v.string(),
    value: v.number(),
  }),
)

export type ApiCoreDtoClickStreamHitConversionInfoSchema = v.InferOutput<
  typeof ApiCoreDtoClickStreamHitConversionInfoSchema
>

export const ApiCoreDtoTagsTagSchema = v.partial(
  v.object({
    datapoints: v.array(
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
    ),
    groups: v.array(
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
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
  }),
)

export type ApiCoreDtoTagsTagSchema = v.InferOutput<typeof ApiCoreDtoTagsTagSchema>

export const ApiCoreDtoClickStreamHitDatapointInfoSchema = v.partial(
  v.object({
    creationDate: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    datapointFavourite: v.boolean(),
    datapointId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    datapointName: v.string(),
    datapointTitle: v.string(),
    datapointType: v.string(),
    destinationUrl: v.string(),
    groupId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    groupName: v.string(),
    isABTest: v.boolean(),
    isPrivateShared: v.boolean(),
    isPublic: v.boolean(),
    notes: v.string(),
    status: v.picklist(['Active', 'Paused', 'Abuse', 'Deleted']),
    tags: v.array(ApiCoreDtoTagsTagSchema),
    trackingCode: v.string(),
  }),
)

export type ApiCoreDtoClickStreamHitDatapointInfoSchema = v.InferOutput<
  typeof ApiCoreDtoClickStreamHitDatapointInfoSchema
>

export const ApiCoreDtoClickStreamHitLocationInfoSchema = v.partial(
  v.object({
    areacode: v.string(),
    city: v.string(),
    country: v.string(),
    latitude: v.number(),
    longitude: v.number(),
    metrocode: v.string(),
    organization: v.string(),
    postalcode: v.string(),
    region: v.string(),
    regionName: v.string(),
  }),
)

export type ApiCoreDtoClickStreamHitLocationInfoSchema = v.InferOutput<
  typeof ApiCoreDtoClickStreamHitLocationInfoSchema
>

export const ApiCoreDtoClickStreamHitOsInfoSchema = v.partial(
  v.object({
    familyId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    familyName: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
  }),
)

export type ApiCoreDtoClickStreamHitOsInfoSchema = v.InferOutput<
  typeof ApiCoreDtoClickStreamHitOsInfoSchema
>

export const ApiCoreDtoClickStreamHitSourceSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    param: v.string(),
  }),
)

export type ApiCoreDtoClickStreamHitSourceSchema = v.InferOutput<
  typeof ApiCoreDtoClickStreamHitSourceSchema
>

export const ApiCoreDtoClickStreamHitSchema = v.partial(
  v.object({
    accessTime: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    browser: ApiCoreDtoClickStreamHitBrowserInfoSchema,
    clientLanguage: v.string(),
    conversion1: ApiCoreDtoClickStreamHitConversionInfoSchema,
    conversion2: ApiCoreDtoClickStreamHitConversionInfoSchema,
    conversion3: ApiCoreDtoClickStreamHitConversionInfoSchema,
    conversion4: ApiCoreDtoClickStreamHitConversionInfoSchema,
    conversion5: ApiCoreDtoClickStreamHitConversionInfoSchema,
    conversions: v.array(ApiCoreDtoClickStreamHitConversionInfoSchema),
    entity: ApiCoreDtoClickStreamHitDatapointInfoSchema,
    ip: v.string(),
    isProxy: v.string(),
    isSpider: v.string(),
    isUnique: v.string(),
    location: ApiCoreDtoClickStreamHitLocationInfoSchema,
    org: v.string(),
    os: ApiCoreDtoClickStreamHitOsInfoSchema,
    queryParams: v.string(),
    realDestinationUrl: v.string(),
    referer: v.string(),
    source: ApiCoreDtoClickStreamHitSourceSchema,
    type: v.string(),
  }),
)

export type ApiCoreDtoClickStreamHitSchema = v.InferOutput<typeof ApiCoreDtoClickStreamHitSchema>

export const ApiCoreDtoClickStreamHitListPageSchema = v.partial(
  v.object({ hits: v.array(ApiCoreDtoClickStreamHitSchema), lastKey: v.string() }),
)

export type ApiCoreDtoClickStreamHitListPageSchema = v.InferOutput<
  typeof ApiCoreDtoClickStreamHitListPageSchema
>

export const ApiCoreDtoConversionsConversionSchema = v.partial(
  v.object({
    code: v.string(),
    creationDate: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    deleted: v.boolean(),
    description: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    protocol: v.picklist(['Http', 'Https']),
    value: v.number(),
  }),
)

export type ApiCoreDtoConversionsConversionSchema = v.InferOutput<
  typeof ApiCoreDtoConversionsConversionSchema
>

export const ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema = v.partial(
  v.object({
    emailDestinationUrl: v.string(),
    mobileDestinationUrl: v.string(),
    spidersDestinationUrl: v.string(),
  }),
)

export type ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema = v.InferOutput<
  typeof ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema
>

export const ApiCoreDtoDatapointsMultipleDestinationItemSchema = v.partial(
  v.object({ url: v.string() }),
)

export type ApiCoreDtoDatapointsMultipleDestinationItemSchema = v.InferOutput<
  typeof ApiCoreDtoDatapointsMultipleDestinationItemSchema
>

export const ApiCoreDtoDatapointsDatapointRetargetingInfoSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
  }),
)

export type ApiCoreDtoDatapointsDatapointRetargetingInfoSchema = v.InferOutput<
  typeof ApiCoreDtoDatapointsDatapointRetargetingInfoSchema
>

export const ApiCoreDtoDatapointsUniqueDestinationItemSchema = v.partial(
  v.object({ firstDestinationUrl: v.string() }),
)

export type ApiCoreDtoDatapointsUniqueDestinationItemSchema = v.InferOutput<
  typeof ApiCoreDtoDatapointsUniqueDestinationItemSchema
>

export const ApiCoreDtoDatapointsUrlByLanguageItemSchema = v.partial(
  v.object({ languageCode: v.string(), url: v.string() }),
)

export type ApiCoreDtoDatapointsUrlByLanguageItemSchema = v.InferOutput<
  typeof ApiCoreDtoDatapointsUrlByLanguageItemSchema
>

export const ApiCoreDtoDatapointsUrlByNationItemSchema = v.partial(
  v.object({ nation: v.string(), url: v.string() }),
)

export type ApiCoreDtoDatapointsUrlByNationItemSchema = v.InferOutput<
  typeof ApiCoreDtoDatapointsUrlByNationItemSchema
>

export const ApiCoreDtoDatapointsWeightedDestinationItemSchema = v.partial(
  v.object({
    url: v.string(),
    weight: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ApiCoreDtoDatapointsWeightedDestinationItemSchema = v.InferOutput<
  typeof ApiCoreDtoDatapointsWeightedDestinationItemSchema
>

export const ApiCoreDtoDatapointsTrackingLinkSpecificsSchema = v.partial(
  v.object({
    appendQuery: v.boolean(),
    browserDestinationItem: ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
    destinationMode: v.picklist([
      'Simple',
      'RandomDestination',
      'DestinationByLanguage',
      'SpilloverDestination',
      'DynamicUrl',
      'BrowserDestination',
      'DestinationByNation',
      'UniqueDestination',
      'SequentialDestination',
      'WeightedDestination',
    ]),
    domainId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    encodeUrl: v.boolean(),
    expirationClicks: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    expirationDate: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    firstUrl: v.string(),
    goDomainId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    hideUrl: v.boolean(),
    hideUrlTitle: v.string(),
    isABTest: v.boolean(),
    password: v.string(),
    pauseAfterClicksExpiration: v.boolean(),
    pauseAfterDateExpiration: v.boolean(),
    randomDestinationItems: v.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
    redirectType: v.picklist(['PermanentRedirect', 'TemporaryRedirect']),
    referrerClean: v.picklist(['None', 'Clean', 'Myself']),
    scripts: v.array(ApiCoreDtoDatapointsDatapointRetargetingInfoSchema),
    sequentialDestinationItems: v.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
    spilloverDestinationItems: v.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
    uniqueDestinationItem: ApiCoreDtoDatapointsUniqueDestinationItemSchema,
    url: v.string(),
    urlAfterClicksExpiration: v.string(),
    urlAfterDateExpiration: v.string(),
    urlsByLanguage: v.array(ApiCoreDtoDatapointsUrlByLanguageItemSchema),
    urlsByNation: v.array(ApiCoreDtoDatapointsUrlByNationItemSchema),
    weightedDestinationItems: v.array(ApiCoreDtoDatapointsWeightedDestinationItemSchema),
  }),
)

export type ApiCoreDtoDatapointsTrackingLinkSpecificsSchema = v.InferOutput<
  typeof ApiCoreDtoDatapointsTrackingLinkSpecificsSchema
>

export const ApiCoreDtoDatapointsTrackingPixelSpecificsSchema = v.partial(
  v.object({ parameterNote: v.string() }),
)

export type ApiCoreDtoDatapointsTrackingPixelSpecificsSchema = v.InferOutput<
  typeof ApiCoreDtoDatapointsTrackingPixelSpecificsSchema
>

export const ApiCoreDtoDatapointsDatapointSchema = v.partial(
  v.object({
    creationDate: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    encodeIp: v.boolean(),
    fifthConversionId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    fifthConversionName: v.string(),
    firstConversionId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    firstConversionName: v.string(),
    fourthConversionId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    fourthConversionName: v.string(),
    groupId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    groupName: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    isPublic: v.boolean(),
    isSecured: v.boolean(),
    lightTracking: v.boolean(),
    name: v.string(),
    notes: v.string(),
    preferred: v.boolean(),
    redirectOnly: v.boolean(),
    secondConversionId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    secondConversionName: v.string(),
    status: v.picklist(['Active', 'Paused', 'Abuse', 'Deleted']),
    tags: v.array(ApiCoreDtoTagsTagSchema),
    thirdConversionId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    thirdConversionName: v.string(),
    title: v.string(),
    trackingCode: v.string(),
    type: v.picklist(['TrackingLink', 'TrackingPixel']),
    typeTL: ApiCoreDtoDatapointsTrackingLinkSpecificsSchema,
    typeTP: ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
    writePermited: v.boolean(),
  }),
)

export type ApiCoreDtoDatapointsDatapointSchema = v.InferOutput<
  typeof ApiCoreDtoDatapointsDatapointSchema
>

export const ApiCoreDtoDomainsDomainSchema = v.partial(
  v.object({
    custom404: v.string(),
    customHomepage: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    type: v.picklist(['System', 'Go', 'Dedicated', 'Personal']),
  }),
)

export type ApiCoreDtoDomainsDomainSchema = v.InferOutput<typeof ApiCoreDtoDomainsDomainSchema>

export const ApiCoreDtoEntityUriLongSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    uri: v.string(),
  }),
)

export type ApiCoreDtoEntityUriLongSchema = v.InferOutput<typeof ApiCoreDtoEntityUriLongSchema>

export const ApiCoreDtoGroupsGroupSchema = v.partial(
  v.object({
    creationDate: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    deleted: v.boolean(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    isPublic: v.boolean(),
    name: v.string(),
    notes: v.string(),
    preferred: v.boolean(),
    redirectOnly: v.boolean(),
    tags: v.array(ApiCoreDtoTagsTagSchema),
    writePermited: v.boolean(),
  }),
)

export type ApiCoreDtoGroupsGroupSchema = v.InferOutput<typeof ApiCoreDtoGroupsGroupSchema>

export const ApiCoreDtoRetargetingRetargetingScriptSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    script: v.string(),
  }),
)

export type ApiCoreDtoRetargetingRetargetingScriptSchema = v.InferOutput<
  typeof ApiCoreDtoRetargetingRetargetingScriptSchema
>

export const ApiCoreDtoTopsTopItemSchema = v.partial(
  v.object({
    entityData: SystemObjectSchema,
    id: v.string(),
    lastHitDate: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    spiderClicks: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    spiderHits: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    spiderViews: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalClicks: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalCommissionsCost: v.number(),
    totalConversions: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalConversionsCost: v.number(),
    totalConversionsValue: v.number(),
    totalHits: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalViews: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    uniqueClicks: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    uniqueHits: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    uniqueViews: v.pipe(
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

export type ApiCoreDtoTopsTopItemSchema = v.InferOutput<typeof ApiCoreDtoTopsTopItemSchema>

export const ApiCoreDtoTopsTopSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.description(' (A date in "YmdHis" format)'),
      v.metadata({ examples: ['20120203120530'] }),
    ),
    data: v.array(ApiCoreDtoTopsTopItemSchema),
    key: v.string(),
  }),
)

export type ApiCoreDtoTopsTopSchema = v.InferOutput<typeof ApiCoreDtoTopsTopSchema>

export const ApiCoreRequestsConversionPatchBodySchema = v.partial(
  v.object({
    Action: v.string(),
    Id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    ReplaceId: v.pipe(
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

export type ApiCoreRequestsConversionPatchBodySchema = v.InferOutput<
  typeof ApiCoreRequestsConversionPatchBodySchema
>

export const ApiCoreRequestsDatapointsBatchSchema = v.partial(
  v.object({ List: v.array(ApiCoreDtoDatapointsDatapointSchema) }),
)

export type ApiCoreRequestsDatapointsBatchSchema = v.InferOutput<
  typeof ApiCoreRequestsDatapointsBatchSchema
>

export const ApiCoreRequestsDeleteBatchSchema = v.partial(
  v.object({ Entities: v.array(ApiCoreDtoEntityUriLongSchema) }),
)

export type ApiCoreRequestsDeleteBatchSchema = v.InferOutput<
  typeof ApiCoreRequestsDeleteBatchSchema
>

export const ApiCoreRequestsGenericTextPatchSchema = v.partial(v.object({ Text: v.string() }))

export type ApiCoreRequestsGenericTextPatchSchema = v.InferOutput<
  typeof ApiCoreRequestsGenericTextPatchSchema
>

export const ApiCoreRequestsPatchBodySchema = v.partial(
  v.object({
    Action: v.string(),
    Id: v.pipe(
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

export type ApiCoreRequestsPatchBodySchema = v.InferOutput<typeof ApiCoreRequestsPatchBodySchema>

export const ApiCoreRequestsPatchBodyBatchSchema = v.partial(
  v.object({ PatchRequests: v.array(ApiCoreRequestsPatchBodySchema) }),
)

export type ApiCoreRequestsPatchBodyBatchSchema = v.InferOutput<
  typeof ApiCoreRequestsPatchBodyBatchSchema
>

export const ApiCoreRequestsPermissionPatchRequestSchema = v.partial(
  v.object({
    Action: v.string(),
    Id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Verb: v.string(),
  }),
)

export type ApiCoreRequestsPermissionPatchRequestSchema = v.InferOutput<
  typeof ApiCoreRequestsPermissionPatchRequestSchema
>

export const ApiCoreResponsesCountResponceSchema = v.partial(
  v.object({
    count: v.pipe(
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

export type ApiCoreResponsesCountResponceSchema = v.InferOutput<
  typeof ApiCoreResponsesCountResponceSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema =
  v.partial(v.object({ entities: v.array(ApiCoreDtoAccountingDomainWhitelistEntrySchema) }))

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema =
  v.InferOutput<
    typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema
  >

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema = v.partial(
  v.object({ entities: v.array(ApiCoreDtoAccountingIpBlacklistEntrySchema) }),
)

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema =
  v.InferOutput<typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema = v.partial(
  v.object({ entities: v.array(ApiCoreDtoAggregatedAggregatedResultSchema) }),
)

export type ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema =
  v.InferOutput<typeof ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema = v.partial(
  v.object({ entities: v.array(ApiCoreDtoClickStreamHitSchema) }),
)

export type ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema = v.InferOutput<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema = v.partial(
  v.object({ entities: v.array(ApiCoreDtoGrantsGrantSchema) }),
)

export type ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema = v.InferOutput<
  typeof ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema
>

export const ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema = v.partial(
  v.object({ entities: v.array(ApiCoreResponsesEntityUriSystemInt64Schema) }),
)

export type ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema =
  v.InferOutput<typeof ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema>

export const ClickMeterInfrastructureValidationValidationFailureSchema = v.partial(
  v.object({
    code: SystemObjectSchema,
    errorMessage: v.string(),
    errorValue: SystemObjectSchema,
    property: v.string(),
  }),
)

export type ClickMeterInfrastructureValidationValidationFailureSchema = v.InferOutput<
  typeof ClickMeterInfrastructureValidationValidationFailureSchema
>

export const ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema =
  v.partial(
    v.object({
      entityData: ApiCoreDtoDatapointsDatapointSchema,
      errors: v.array(ClickMeterInfrastructureValidationValidationFailureSchema),
      result: ApiCoreResponsesEntityUriSystemInt64Schema,
      status: v.string(),
    }),
  )

export type ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema =
  v.InferOutput<
    typeof ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema
  >
