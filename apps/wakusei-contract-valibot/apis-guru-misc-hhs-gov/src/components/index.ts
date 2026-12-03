import * as v from 'valibot'

export const AlternateImageSchema = v.partial(
  v.object({
    height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    url: v.string(),
    width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AlternateImageSchema = v.InferOutput<typeof AlternateImageSchema>

export const MessageSchema = v.partial(
  v.object({
    errorCode: v.string(),
    errorDetail: v.string(),
    errorMessage: v.string(),
    userMessage: v.string(),
  }),
)

export type MessageSchema = v.InferOutput<typeof MessageSchema>

export const PaginationSchema = v.partial(
  v.object({
    count: v.pipe(v.number(), v.integer()),
    currentUrl: v.string(),
    max: v.pipe(v.number(), v.integer()),
    nextUrl: v.string(),
    offset: v.pipe(v.number(), v.integer()),
    pageNum: v.pipe(v.number(), v.integer()),
    previousUrl: v.string(),
    sort: v.string(),
    total: v.pipe(v.number(), v.integer()),
    totalPages: v.pipe(v.number(), v.integer()),
  }),
)

export type PaginationSchema = v.InferOutput<typeof PaginationSchema>

export const MetaSchema = v.partial(
  v.object({
    messages: v.array(MessageSchema),
    pagination: PaginationSchema,
    status: v.pipe(v.number(), v.integer()),
  }),
)

export type MetaSchema = v.InferOutput<typeof MetaSchema>

export const AlternateImageWrappedSchema = v.partial(
  v.object({ callback: v.string(), meta: MetaSchema, results: v.array(AlternateImageSchema) }),
)

export type AlternateImageWrappedSchema = v.InferOutput<typeof AlternateImageWrappedSchema>

export const SourceSchema = v.partial(
  v.object({
    acronym: v.string(),
    contactEmail: v.string(),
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
    largeLogoUrl: v.string(),
    name: v.string(),
    smallLogoUrl: v.string(),
    websiteUrl: v.string(),
  }),
)

export type SourceSchema = v.InferOutput<typeof SourceSchema>

export const CampaignSchema = v.partial(
  v.object({
    contactEmail: v.string(),
    description: v.string(),
    endDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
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
    source: SourceSchema,
    startDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  }),
)

export type CampaignSchema = v.InferOutput<typeof CampaignSchema>

export const CampaignWrappedSchema = v.partial(
  v.object({ callback: v.string(), meta: MetaSchema, results: v.array(CampaignSchema) }),
)

export type CampaignWrappedSchema = v.InferOutput<typeof CampaignWrappedSchema>

export const ExtendedAttributeSchema = v.partial(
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
    value: v.string(),
  }),
)

export type ExtendedAttributeSchema = v.InferOutput<typeof ExtendedAttributeSchema>

export const LanguageSchema = v.partial(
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
    isActive: v.boolean(),
    isoCode: v.string(),
    name: v.string(),
  }),
)

export type LanguageSchema = v.InferOutput<typeof LanguageSchema>

export const CollectionSchema = v.partial(
  v.object({
    campaigns: v.array(CampaignSchema),
    createdBy: v.string(),
    customAttributionUrl: v.string(),
    customPreviewUrl: v.string(),
    customThumbnailUrl: v.string(),
    dateContentAuthored: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateContentPublished: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateContentReviewed: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateContentUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateSyndicationCaptured: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateSyndicationUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateSyndicationVisible: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    description: v.string(),
    extendedAttributes: v.array(ExtendedAttributeSchema),
    externalGuid: v.string(),
    foreignSyndicationAPIUrl: v.string(),
    hash: v.string(),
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
    language: LanguageSchema,
    mediaType: v.string(),
    name: v.string(),
    source: SourceSchema,
    sourceUrl: v.string(),
    targetUrl: v.string(),
  }),
)

export type CollectionSchema = v.InferOutput<typeof CollectionSchema>

export const CollectionWrappedSchema = v.partial(
  v.object({ callback: v.string(), meta: MetaSchema, results: v.array(CollectionSchema) }),
)

export type CollectionWrappedSchema = v.InferOutput<typeof CollectionWrappedSchema>

export const ExtendedAttributeWrappedSchema = v.partial(
  v.object({ callback: v.string(), meta: MetaSchema, results: v.array(ExtendedAttributeSchema) }),
)

export type ExtendedAttributeWrappedSchema = v.InferOutput<typeof ExtendedAttributeWrappedSchema>

export const HtmlSchema = v.partial(
  v.object({
    campaigns: v.array(CampaignSchema),
    createdBy: v.string(),
    customAttributionUrl: v.string(),
    customPreviewUrl: v.string(),
    customThumbnailUrl: v.string(),
    dateContentAuthored: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateContentPublished: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateContentReviewed: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateContentUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateSyndicationCaptured: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateSyndicationUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateSyndicationVisible: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    description: v.string(),
    extendedAttributes: v.array(ExtendedAttributeSchema),
    externalGuid: v.string(),
    foreignSyndicationAPIUrl: v.string(),
    hash: v.string(),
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
    language: LanguageSchema,
    mediaType: v.string(),
    name: v.string(),
    source: SourceSchema,
    sourceUrl: v.string(),
    targetUrl: v.string(),
  }),
)

export type HtmlSchema = v.InferOutput<typeof HtmlSchema>

export const HtmlWrappedSchema = v.partial(
  v.object({ callback: v.string(), meta: MetaSchema, results: v.array(HtmlSchema) }),
)

export type HtmlWrappedSchema = v.InferOutput<typeof HtmlWrappedSchema>

export const ImageSchema = v.partial(
  v.object({
    campaigns: v.array(CampaignSchema),
    createdBy: v.string(),
    customAttributionUrl: v.string(),
    customPreviewUrl: v.string(),
    customThumbnailUrl: v.string(),
    dateContentAuthored: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateContentPublished: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateContentReviewed: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateContentUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateSyndicationCaptured: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateSyndicationUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateSyndicationVisible: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    description: v.string(),
    extendedAttributes: v.array(ExtendedAttributeSchema),
    externalGuid: v.string(),
    foreignSyndicationAPIUrl: v.string(),
    hash: v.string(),
    height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    language: LanguageSchema,
    mediaType: v.string(),
    name: v.string(),
    source: SourceSchema,
    sourceUrl: v.string(),
    targetUrl: v.string(),
    width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ImageSchema = v.InferOutput<typeof ImageSchema>

export const ImageWrappedSchema = v.partial(
  v.object({ callback: v.string(), meta: MetaSchema, results: v.array(ImageSchema) }),
)

export type ImageWrappedSchema = v.InferOutput<typeof ImageWrappedSchema>

export const InfographicSchema = v.partial(
  v.object({
    campaigns: v.array(CampaignSchema),
    createdBy: v.string(),
    customAttributionUrl: v.string(),
    customPreviewUrl: v.string(),
    customThumbnailUrl: v.string(),
    dateContentAuthored: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateContentPublished: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateContentReviewed: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateContentUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateSyndicationCaptured: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateSyndicationUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateSyndicationVisible: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    description: v.string(),
    extendedAttributes: v.array(ExtendedAttributeSchema),
    externalGuid: v.string(),
    foreignSyndicationAPIUrl: v.string(),
    hash: v.string(),
    height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    language: LanguageSchema,
    mediaType: v.string(),
    name: v.string(),
    source: SourceSchema,
    sourceUrl: v.string(),
    targetUrl: v.string(),
    width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type InfographicSchema = v.InferOutput<typeof InfographicSchema>

export const InfographicWrappedSchema = v.partial(
  v.object({ callback: v.string(), meta: MetaSchema, results: v.array(InfographicSchema) }),
)

export type InfographicWrappedSchema = v.InferOutput<typeof InfographicWrappedSchema>

export const LanguageWrappedSchema = v.partial(
  v.object({ callback: v.string(), meta: MetaSchema, results: v.array(LanguageSchema) }),
)

export type LanguageWrappedSchema = v.InferOutput<typeof LanguageWrappedSchema>

export const MediaItemSchema = v.partial(
  v.object({
    campaigns: v.array(CampaignSchema),
    createdBy: v.string(),
    customAttributionUrl: v.string(),
    customPreviewUrl: v.string(),
    customThumbnailUrl: v.string(),
    dateContentAuthored: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateContentPublished: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateContentReviewed: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateContentUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateSyndicationCaptured: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateSyndicationUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateSyndicationVisible: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    description: v.string(),
    extendedAttributes: v.array(ExtendedAttributeSchema),
    externalGuid: v.string(),
    foreignSyndicationAPIUrl: v.string(),
    hash: v.string(),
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
    language: LanguageSchema,
    mediaType: v.string(),
    name: v.string(),
    source: SourceSchema,
    sourceUrl: v.string(),
    targetUrl: v.string(),
  }),
)

export type MediaItemSchema = v.InferOutput<typeof MediaItemSchema>

export const MediaItemWrappedSchema = v.partial(
  v.object({ callback: v.string(), meta: MetaSchema, results: v.array(MediaItemSchema) }),
)

export type MediaItemWrappedSchema = v.InferOutput<typeof MediaItemWrappedSchema>

export const MediaTypeHolderSchema = v.partial(
  v.object({ description: v.string(), name: v.string() }),
)

export type MediaTypeHolderSchema = v.InferOutput<typeof MediaTypeHolderSchema>

export const MediaTypeHolderWrappedSchema = v.partial(
  v.object({ callback: v.string(), meta: MetaSchema, results: v.array(MediaTypeHolderSchema) }),
)

export type MediaTypeHolderWrappedSchema = v.InferOutput<typeof MediaTypeHolderWrappedSchema>

export const MessageWrappedSchema = v.partial(
  v.object({ callback: v.string(), meta: MetaSchema, results: v.array(MessageSchema) }),
)

export type MessageWrappedSchema = v.InferOutput<typeof MessageWrappedSchema>

export const MetaWrappedSchema = v.partial(
  v.object({ callback: v.string(), meta: MetaSchema, results: v.array(MetaSchema) }),
)

export type MetaWrappedSchema = v.InferOutput<typeof MetaWrappedSchema>

export const PDFSchema = v.partial(
  v.object({
    campaigns: v.array(CampaignSchema),
    createdBy: v.string(),
    customAttributionUrl: v.string(),
    customPreviewUrl: v.string(),
    customThumbnailUrl: v.string(),
    dateContentAuthored: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateContentPublished: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateContentReviewed: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateContentUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateSyndicationCaptured: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateSyndicationUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateSyndicationVisible: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    description: v.string(),
    extendedAttributes: v.array(ExtendedAttributeSchema),
    externalGuid: v.string(),
    foreignSyndicationAPIUrl: v.string(),
    hash: v.string(),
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
    language: LanguageSchema,
    mediaType: v.string(),
    name: v.string(),
    source: SourceSchema,
    sourceUrl: v.string(),
    targetUrl: v.string(),
  }),
)

export type PDFSchema = v.InferOutput<typeof PDFSchema>

export const PDFWrappedSchema = v.partial(
  v.object({ callback: v.string(), meta: MetaSchema, results: v.array(PDFSchema) }),
)

export type PDFWrappedSchema = v.InferOutput<typeof PDFWrappedSchema>

export const PaginationWrappedSchema = v.partial(
  v.object({ callback: v.string(), meta: MetaSchema, results: v.array(PaginationSchema) }),
)

export type PaginationWrappedSchema = v.InferOutput<typeof PaginationWrappedSchema>

export const ResourceWrappedSchema = v.any()

export type ResourceWrappedSchema = v.InferOutput<typeof ResourceWrappedSchema>

export const SourceWrappedSchema = v.partial(
  v.object({ callback: v.string(), meta: MetaSchema, results: v.array(SourceSchema) }),
)

export type SourceWrappedSchema = v.InferOutput<typeof SourceWrappedSchema>

export const SyndicateMarshallerSchema = v.partial(
  v.object({
    content: v.string(),
    description: v.string(),
    id: v.pipe(v.number(), v.integer()),
    mediaType: v.string(),
    name: v.string(),
    sourceUrl: v.string(),
  }),
)

export type SyndicateMarshallerSchema = v.InferOutput<typeof SyndicateMarshallerSchema>

export const SyndicateMarshallerWrappedSchema = v.partial(
  v.object({ callback: v.string(), meta: MetaSchema, results: v.array(SyndicateMarshallerSchema) }),
)

export type SyndicateMarshallerWrappedSchema = v.InferOutput<
  typeof SyndicateMarshallerWrappedSchema
>

export const TagLanguageMarshallerSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    isActive: v.boolean(),
    isoCode: v.string(),
    name: v.string(),
  }),
)

export type TagLanguageMarshallerSchema = v.InferOutput<typeof TagLanguageMarshallerSchema>

export const TagLanguageMarshallerWrappedSchema = v.partial(
  v.object({
    callback: v.string(),
    meta: MetaSchema,
    results: v.array(TagLanguageMarshallerSchema),
  }),
)

export type TagLanguageMarshallerWrappedSchema = v.InferOutput<
  typeof TagLanguageMarshallerWrappedSchema
>

export const TagTypeMarshallerSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()), name: v.string() }),
)

export type TagTypeMarshallerSchema = v.InferOutput<typeof TagTypeMarshallerSchema>

export const TagMarshallerSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    language: TagLanguageMarshallerSchema,
    name: v.string(),
    type: TagTypeMarshallerSchema,
  }),
)

export type TagMarshallerSchema = v.InferOutput<typeof TagMarshallerSchema>

export const TagMarshallerWrappedSchema = v.partial(
  v.object({ callback: v.string(), meta: MetaSchema, results: v.array(TagMarshallerSchema) }),
)

export type TagMarshallerWrappedSchema = v.InferOutput<typeof TagMarshallerWrappedSchema>

export const TagTypeMarshallerWrappedSchema = v.partial(
  v.object({ callback: v.string(), meta: MetaSchema, results: v.array(TagTypeMarshallerSchema) }),
)

export type TagTypeMarshallerWrappedSchema = v.InferOutput<typeof TagTypeMarshallerWrappedSchema>

export const TwitterAccountSchema = v.any()

export type TwitterAccountSchema = v.InferOutput<typeof TwitterAccountSchema>

export const TweetSchema = v.partial(
  v.object({
    account: TwitterAccountSchema,
    campaigns: v.array(CampaignSchema),
    createdBy: v.string(),
    customAttributionUrl: v.string(),
    customPreviewUrl: v.string(),
    customThumbnailUrl: v.string(),
    dateContentAuthored: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateContentPublished: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateContentReviewed: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateContentUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateSyndicationCaptured: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateSyndicationUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateSyndicationVisible: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    description: v.string(),
    extendedAttributes: v.array(ExtendedAttributeSchema),
    externalGuid: v.string(),
    foreignSyndicationAPIUrl: v.string(),
    hash: v.string(),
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
    language: LanguageSchema,
    mediaType: v.string(),
    mediaUrl: v.string(),
    messageText: v.string(),
    name: v.string(),
    source: SourceSchema,
    sourceUrl: v.string(),
    targetUrl: v.string(),
    tweetDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    tweetId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    videoVariantUrl: v.string(),
  }),
)

export type TweetSchema = v.InferOutput<typeof TweetSchema>

export const TweetWrappedSchema = v.partial(
  v.object({ callback: v.string(), meta: MetaSchema, results: v.array(TweetSchema) }),
)

export type TweetWrappedSchema = v.InferOutput<typeof TweetWrappedSchema>

export const VideoSchema = v.partial(
  v.object({
    campaigns: v.array(CampaignSchema),
    createdBy: v.string(),
    customAttributionUrl: v.string(),
    customPreviewUrl: v.string(),
    customThumbnailUrl: v.string(),
    dateContentAuthored: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateContentPublished: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateContentReviewed: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateContentUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateSyndicationCaptured: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateSyndicationUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dateSyndicationVisible: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    description: v.string(),
    extendedAttributes: v.array(ExtendedAttributeSchema),
    externalGuid: v.string(),
    foreignSyndicationAPIUrl: v.string(),
    hash: v.string(),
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
    language: LanguageSchema,
    mediaType: v.string(),
    name: v.string(),
    source: SourceSchema,
    sourceUrl: v.string(),
    targetUrl: v.string(),
  }),
)

export type VideoSchema = v.InferOutput<typeof VideoSchema>

export const VideoWrappedSchema = v.partial(
  v.object({ callback: v.string(), meta: MetaSchema, results: v.array(VideoSchema) }),
)

export type VideoWrappedSchema = v.InferOutput<typeof VideoWrappedSchema>

export const YoutubeMetadataSchema = v.partial(v.object({}))

export type YoutubeMetadataSchema = v.InferOutput<typeof YoutubeMetadataSchema>

export const YoutubeMetadataWrappedSchema = v.partial(
  v.object({ callback: v.string(), meta: MetaSchema, results: v.array(YoutubeMetadataSchema) }),
)

export type YoutubeMetadataWrappedSchema = v.InferOutput<typeof YoutubeMetadataWrappedSchema>

export const TestSchema = v.any()

export type TestSchema = v.InferOutput<typeof TestSchema>
