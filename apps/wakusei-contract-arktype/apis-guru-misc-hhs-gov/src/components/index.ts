import { type } from 'arktype'

export const AlternateImageSchema = type({
  'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'url?': 'string',
  'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type AlternateImageSchema = typeof AlternateImageSchema.infer

export const MessageSchema = type({
  'errorCode?': 'string',
  'errorDetail?': 'string',
  'errorMessage?': 'string',
  'userMessage?': 'string',
})

export type MessageSchema = typeof MessageSchema.infer

export const PaginationSchema = type({
  'count?': 'number.integer',
  'currentUrl?': 'string',
  'max?': 'number.integer',
  'nextUrl?': 'string',
  'offset?': 'number.integer',
  'pageNum?': 'number.integer',
  'previousUrl?': 'string',
  'sort?': 'string',
  'total?': 'number.integer',
  'totalPages?': 'number.integer',
})

export type PaginationSchema = typeof PaginationSchema.infer

export const MetaSchema = type({
  'messages?': type(MessageSchema).array(),
  'pagination?': PaginationSchema,
  'status?': 'number.integer',
})

export type MetaSchema = typeof MetaSchema.infer

export const AlternateImageWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(AlternateImageSchema).array(),
})

export type AlternateImageWrappedSchema = typeof AlternateImageWrappedSchema.infer

export const SourceSchema = type({
  'acronym?': 'string',
  'contactEmail?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'largeLogoUrl?': 'string',
  'name?': 'string',
  'smallLogoUrl?': 'string',
  'websiteUrl?': 'string',
})

export type SourceSchema = typeof SourceSchema.infer

export const CampaignSchema = type({
  'contactEmail?': 'string',
  'description?': 'string',
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'source?': SourceSchema,
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
})

export type CampaignSchema = typeof CampaignSchema.infer

export const CampaignWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(CampaignSchema).array(),
})

export type CampaignWrappedSchema = typeof CampaignWrappedSchema.infer

export const ExtendedAttributeSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'value?': 'string',
})

export type ExtendedAttributeSchema = typeof ExtendedAttributeSchema.infer

export const LanguageSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'isActive?': 'boolean',
  'isoCode?': 'string',
  'name?': 'string',
})

export type LanguageSchema = typeof LanguageSchema.infer

export const CollectionSchema = type({
  'campaigns?': type(CampaignSchema).array(),
  'createdBy?': 'string',
  'customAttributionUrl?': 'string',
  'customPreviewUrl?': 'string',
  'customThumbnailUrl?': 'string',
  'dateContentAuthored?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentPublished?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentReviewed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationCaptured?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationVisible?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'description?': 'string',
  'extendedAttributes?': type(ExtendedAttributeSchema).array(),
  'externalGuid?': 'string',
  'foreignSyndicationAPIUrl?': 'string',
  'hash?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'language?': LanguageSchema,
  'mediaType?': 'string',
  'name?': 'string',
  'source?': SourceSchema,
  'sourceUrl?': 'string',
  'targetUrl?': 'string',
})

export type CollectionSchema = typeof CollectionSchema.infer

export const CollectionWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(CollectionSchema).array(),
})

export type CollectionWrappedSchema = typeof CollectionWrappedSchema.infer

export const ExtendedAttributeWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(ExtendedAttributeSchema).array(),
})

export type ExtendedAttributeWrappedSchema = typeof ExtendedAttributeWrappedSchema.infer

export const HtmlSchema = type({
  'campaigns?': type(CampaignSchema).array(),
  'createdBy?': 'string',
  'customAttributionUrl?': 'string',
  'customPreviewUrl?': 'string',
  'customThumbnailUrl?': 'string',
  'dateContentAuthored?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentPublished?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentReviewed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationCaptured?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationVisible?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'description?': 'string',
  'extendedAttributes?': type(ExtendedAttributeSchema).array(),
  'externalGuid?': 'string',
  'foreignSyndicationAPIUrl?': 'string',
  'hash?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'language?': LanguageSchema,
  'mediaType?': 'string',
  'name?': 'string',
  'source?': SourceSchema,
  'sourceUrl?': 'string',
  'targetUrl?': 'string',
})

export type HtmlSchema = typeof HtmlSchema.infer

export const HtmlWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(HtmlSchema).array(),
})

export type HtmlWrappedSchema = typeof HtmlWrappedSchema.infer

export const ImageSchema = type({
  'campaigns?': type(CampaignSchema).array(),
  'createdBy?': 'string',
  'customAttributionUrl?': 'string',
  'customPreviewUrl?': 'string',
  'customThumbnailUrl?': 'string',
  'dateContentAuthored?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentPublished?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentReviewed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationCaptured?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationVisible?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'description?': 'string',
  'extendedAttributes?': type(ExtendedAttributeSchema).array(),
  'externalGuid?': 'string',
  'foreignSyndicationAPIUrl?': 'string',
  'hash?': 'string',
  'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'language?': LanguageSchema,
  'mediaType?': 'string',
  'name?': 'string',
  'source?': SourceSchema,
  'sourceUrl?': 'string',
  'targetUrl?': 'string',
  'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ImageSchema = typeof ImageSchema.infer

export const ImageWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(ImageSchema).array(),
})

export type ImageWrappedSchema = typeof ImageWrappedSchema.infer

export const InfographicSchema = type({
  'campaigns?': type(CampaignSchema).array(),
  'createdBy?': 'string',
  'customAttributionUrl?': 'string',
  'customPreviewUrl?': 'string',
  'customThumbnailUrl?': 'string',
  'dateContentAuthored?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentPublished?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentReviewed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationCaptured?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationVisible?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'description?': 'string',
  'extendedAttributes?': type(ExtendedAttributeSchema).array(),
  'externalGuid?': 'string',
  'foreignSyndicationAPIUrl?': 'string',
  'hash?': 'string',
  'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'language?': LanguageSchema,
  'mediaType?': 'string',
  'name?': 'string',
  'source?': SourceSchema,
  'sourceUrl?': 'string',
  'targetUrl?': 'string',
  'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type InfographicSchema = typeof InfographicSchema.infer

export const InfographicWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(InfographicSchema).array(),
})

export type InfographicWrappedSchema = typeof InfographicWrappedSchema.infer

export const LanguageWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(LanguageSchema).array(),
})

export type LanguageWrappedSchema = typeof LanguageWrappedSchema.infer

export const MediaItemSchema = type({
  'campaigns?': type(CampaignSchema).array(),
  'createdBy?': 'string',
  'customAttributionUrl?': 'string',
  'customPreviewUrl?': 'string',
  'customThumbnailUrl?': 'string',
  'dateContentAuthored?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentPublished?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentReviewed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationCaptured?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationVisible?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'description?': 'string',
  'extendedAttributes?': type(ExtendedAttributeSchema).array(),
  'externalGuid?': 'string',
  'foreignSyndicationAPIUrl?': 'string',
  'hash?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'language?': LanguageSchema,
  'mediaType?': 'string',
  'name?': 'string',
  'source?': SourceSchema,
  'sourceUrl?': 'string',
  'targetUrl?': 'string',
})

export type MediaItemSchema = typeof MediaItemSchema.infer

export const MediaItemWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(MediaItemSchema).array(),
})

export type MediaItemWrappedSchema = typeof MediaItemWrappedSchema.infer

export const MediaTypeHolderSchema = type({ 'description?': 'string', 'name?': 'string' })

export type MediaTypeHolderSchema = typeof MediaTypeHolderSchema.infer

export const MediaTypeHolderWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(MediaTypeHolderSchema).array(),
})

export type MediaTypeHolderWrappedSchema = typeof MediaTypeHolderWrappedSchema.infer

export const MessageWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(MessageSchema).array(),
})

export type MessageWrappedSchema = typeof MessageWrappedSchema.infer

export const MetaWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(MetaSchema).array(),
})

export type MetaWrappedSchema = typeof MetaWrappedSchema.infer

export const PDFSchema = type({
  'campaigns?': type(CampaignSchema).array(),
  'createdBy?': 'string',
  'customAttributionUrl?': 'string',
  'customPreviewUrl?': 'string',
  'customThumbnailUrl?': 'string',
  'dateContentAuthored?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentPublished?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentReviewed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationCaptured?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationVisible?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'description?': 'string',
  'extendedAttributes?': type(ExtendedAttributeSchema).array(),
  'externalGuid?': 'string',
  'foreignSyndicationAPIUrl?': 'string',
  'hash?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'language?': LanguageSchema,
  'mediaType?': 'string',
  'name?': 'string',
  'source?': SourceSchema,
  'sourceUrl?': 'string',
  'targetUrl?': 'string',
})

export type PDFSchema = typeof PDFSchema.infer

export const PDFWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(PDFSchema).array(),
})

export type PDFWrappedSchema = typeof PDFWrappedSchema.infer

export const PaginationWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(PaginationSchema).array(),
})

export type PaginationWrappedSchema = typeof PaginationWrappedSchema.infer

export const ResourceWrappedSchema = type('unknown')

export type ResourceWrappedSchema = typeof ResourceWrappedSchema.infer

export const SourceWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(SourceSchema).array(),
})

export type SourceWrappedSchema = typeof SourceWrappedSchema.infer

export const SyndicateMarshallerSchema = type({
  'content?': 'string',
  'description?': 'string',
  'id?': 'number.integer',
  'mediaType?': 'string',
  'name?': 'string',
  'sourceUrl?': 'string',
})

export type SyndicateMarshallerSchema = typeof SyndicateMarshallerSchema.infer

export const SyndicateMarshallerWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(SyndicateMarshallerSchema).array(),
})

export type SyndicateMarshallerWrappedSchema = typeof SyndicateMarshallerWrappedSchema.infer

export const TagLanguageMarshallerSchema = type({
  'id?': 'number.integer',
  'isActive?': 'boolean',
  'isoCode?': 'string',
  'name?': 'string',
})

export type TagLanguageMarshallerSchema = typeof TagLanguageMarshallerSchema.infer

export const TagLanguageMarshallerWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(TagLanguageMarshallerSchema).array(),
})

export type TagLanguageMarshallerWrappedSchema = typeof TagLanguageMarshallerWrappedSchema.infer

export const TagTypeMarshallerSchema = type({ 'id?': 'number.integer', 'name?': 'string' })

export type TagTypeMarshallerSchema = typeof TagTypeMarshallerSchema.infer

export const TagMarshallerSchema = type({
  'id?': 'number.integer',
  'language?': TagLanguageMarshallerSchema,
  'name?': 'string',
  'type?': TagTypeMarshallerSchema,
})

export type TagMarshallerSchema = typeof TagMarshallerSchema.infer

export const TagMarshallerWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(TagMarshallerSchema).array(),
})

export type TagMarshallerWrappedSchema = typeof TagMarshallerWrappedSchema.infer

export const TagTypeMarshallerWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(TagTypeMarshallerSchema).array(),
})

export type TagTypeMarshallerWrappedSchema = typeof TagTypeMarshallerWrappedSchema.infer

export const TwitterAccountSchema = type('unknown')

export type TwitterAccountSchema = typeof TwitterAccountSchema.infer

export const TweetSchema = type({
  'account?': TwitterAccountSchema,
  'campaigns?': type(CampaignSchema).array(),
  'createdBy?': 'string',
  'customAttributionUrl?': 'string',
  'customPreviewUrl?': 'string',
  'customThumbnailUrl?': 'string',
  'dateContentAuthored?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentPublished?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentReviewed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationCaptured?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationVisible?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'description?': 'string',
  'extendedAttributes?': type(ExtendedAttributeSchema).array(),
  'externalGuid?': 'string',
  'foreignSyndicationAPIUrl?': 'string',
  'hash?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'language?': LanguageSchema,
  'mediaType?': 'string',
  'mediaUrl?': 'string',
  'messageText?': 'string',
  'name?': 'string',
  'source?': SourceSchema,
  'sourceUrl?': 'string',
  'targetUrl?': 'string',
  'tweetDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'tweetId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'videoVariantUrl?': 'string',
})

export type TweetSchema = typeof TweetSchema.infer

export const TweetWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(TweetSchema).array(),
})

export type TweetWrappedSchema = typeof TweetWrappedSchema.infer

export const VideoSchema = type({
  'campaigns?': type(CampaignSchema).array(),
  'createdBy?': 'string',
  'customAttributionUrl?': 'string',
  'customPreviewUrl?': 'string',
  'customThumbnailUrl?': 'string',
  'dateContentAuthored?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentPublished?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentReviewed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationCaptured?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationVisible?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'description?': 'string',
  'extendedAttributes?': type(ExtendedAttributeSchema).array(),
  'externalGuid?': 'string',
  'foreignSyndicationAPIUrl?': 'string',
  'hash?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'language?': LanguageSchema,
  'mediaType?': 'string',
  'name?': 'string',
  'source?': SourceSchema,
  'sourceUrl?': 'string',
  'targetUrl?': 'string',
})

export type VideoSchema = typeof VideoSchema.infer

export const VideoWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(VideoSchema).array(),
})

export type VideoWrappedSchema = typeof VideoWrappedSchema.infer

export const YoutubeMetadataSchema = type({})

export type YoutubeMetadataSchema = typeof YoutubeMetadataSchema.infer

export const YoutubeMetadataWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(YoutubeMetadataSchema).array(),
})

export type YoutubeMetadataWrappedSchema = typeof YoutubeMetadataWrappedSchema.infer

export const TestSchema = type('unknown')

export type TestSchema = typeof TestSchema.infer
