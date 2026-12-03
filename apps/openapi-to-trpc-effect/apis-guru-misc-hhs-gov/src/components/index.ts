import { Schema, SchemaTransformation } from 'effect'

export const AlternateImageSchema = Schema.Struct({
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type AlternateImageSchema = Schema.Schema.Type<typeof AlternateImageSchema>

export const MessageSchema = Schema.Struct({
  errorCode: Schema.optionalKey(Schema.String),
  errorDetail: Schema.optionalKey(Schema.String),
  errorMessage: Schema.optionalKey(Schema.String),
  userMessage: Schema.optionalKey(Schema.String),
})

export type MessageSchema = Schema.Schema.Type<typeof MessageSchema>

export const PaginationSchema = Schema.Struct({
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  currentUrl: Schema.optionalKey(Schema.String),
  max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  nextUrl: Schema.optionalKey(Schema.String),
  offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pageNum: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  previousUrl: Schema.optionalKey(Schema.String),
  sort: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PaginationSchema = Schema.Schema.Type<typeof PaginationSchema>

export const MetaSchema = Schema.Struct({
  messages: Schema.optionalKey(Schema.Array(MessageSchema)),
  pagination: Schema.optionalKey(PaginationSchema),
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type MetaSchema = Schema.Schema.Type<typeof MetaSchema>

export const AlternateImageWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(AlternateImageSchema)),
})

export type AlternateImageWrappedSchema = Schema.Schema.Type<typeof AlternateImageWrappedSchema>

export const SourceSchema = Schema.Struct({
  acronym: Schema.optionalKey(Schema.String),
  contactEmail: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  largeLogoUrl: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  smallLogoUrl: Schema.optionalKey(Schema.String),
  websiteUrl: Schema.optionalKey(Schema.String),
})

export type SourceSchema = Schema.Schema.Type<typeof SourceSchema>

export const CampaignSchema = Schema.Struct({
  contactEmail: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(SourceSchema),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
})

export type CampaignSchema = Schema.Schema.Type<typeof CampaignSchema>

export const CampaignWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(CampaignSchema)),
})

export type CampaignWrappedSchema = Schema.Schema.Type<typeof CampaignWrappedSchema>

export const ExtendedAttributeSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type ExtendedAttributeSchema = Schema.Schema.Type<typeof ExtendedAttributeSchema>

export const LanguageSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  isActive: Schema.optionalKey(Schema.Boolean),
  isoCode: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type LanguageSchema = Schema.Schema.Type<typeof LanguageSchema>

export const CollectionSchema = Schema.Struct({
  campaigns: Schema.optionalKey(Schema.Array(CampaignSchema)),
  createdBy: Schema.optionalKey(Schema.String),
  customAttributionUrl: Schema.optionalKey(Schema.String),
  customPreviewUrl: Schema.optionalKey(Schema.String),
  customThumbnailUrl: Schema.optionalKey(Schema.String),
  dateContentAuthored: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentPublished: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentReviewed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationCaptured: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationVisible: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  extendedAttributes: Schema.optionalKey(Schema.Array(ExtendedAttributeSchema)),
  externalGuid: Schema.optionalKey(Schema.String),
  foreignSyndicationAPIUrl: Schema.optionalKey(Schema.String),
  hash: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  language: Schema.optionalKey(LanguageSchema),
  mediaType: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(SourceSchema),
  sourceUrl: Schema.optionalKey(Schema.String),
  targetUrl: Schema.optionalKey(Schema.String),
})

export type CollectionSchema = Schema.Schema.Type<typeof CollectionSchema>

export const CollectionWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(CollectionSchema)),
})

export type CollectionWrappedSchema = Schema.Schema.Type<typeof CollectionWrappedSchema>

export const ExtendedAttributeWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(ExtendedAttributeSchema)),
})

export type ExtendedAttributeWrappedSchema = Schema.Schema.Type<
  typeof ExtendedAttributeWrappedSchema
>

export const HtmlSchema = Schema.Struct({
  campaigns: Schema.optionalKey(Schema.Array(CampaignSchema)),
  createdBy: Schema.optionalKey(Schema.String),
  customAttributionUrl: Schema.optionalKey(Schema.String),
  customPreviewUrl: Schema.optionalKey(Schema.String),
  customThumbnailUrl: Schema.optionalKey(Schema.String),
  dateContentAuthored: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentPublished: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentReviewed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationCaptured: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationVisible: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  extendedAttributes: Schema.optionalKey(Schema.Array(ExtendedAttributeSchema)),
  externalGuid: Schema.optionalKey(Schema.String),
  foreignSyndicationAPIUrl: Schema.optionalKey(Schema.String),
  hash: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  language: Schema.optionalKey(LanguageSchema),
  mediaType: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(SourceSchema),
  sourceUrl: Schema.optionalKey(Schema.String),
  targetUrl: Schema.optionalKey(Schema.String),
})

export type HtmlSchema = Schema.Schema.Type<typeof HtmlSchema>

export const HtmlWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(HtmlSchema)),
})

export type HtmlWrappedSchema = Schema.Schema.Type<typeof HtmlWrappedSchema>

export const ImageSchema = Schema.Struct({
  campaigns: Schema.optionalKey(Schema.Array(CampaignSchema)),
  createdBy: Schema.optionalKey(Schema.String),
  customAttributionUrl: Schema.optionalKey(Schema.String),
  customPreviewUrl: Schema.optionalKey(Schema.String),
  customThumbnailUrl: Schema.optionalKey(Schema.String),
  dateContentAuthored: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentPublished: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentReviewed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationCaptured: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationVisible: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  extendedAttributes: Schema.optionalKey(Schema.Array(ExtendedAttributeSchema)),
  externalGuid: Schema.optionalKey(Schema.String),
  foreignSyndicationAPIUrl: Schema.optionalKey(Schema.String),
  hash: Schema.optionalKey(Schema.String),
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  language: Schema.optionalKey(LanguageSchema),
  mediaType: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(SourceSchema),
  sourceUrl: Schema.optionalKey(Schema.String),
  targetUrl: Schema.optionalKey(Schema.String),
  width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type ImageSchema = Schema.Schema.Type<typeof ImageSchema>

export const ImageWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(ImageSchema)),
})

export type ImageWrappedSchema = Schema.Schema.Type<typeof ImageWrappedSchema>

export const InfographicSchema = Schema.Struct({
  campaigns: Schema.optionalKey(Schema.Array(CampaignSchema)),
  createdBy: Schema.optionalKey(Schema.String),
  customAttributionUrl: Schema.optionalKey(Schema.String),
  customPreviewUrl: Schema.optionalKey(Schema.String),
  customThumbnailUrl: Schema.optionalKey(Schema.String),
  dateContentAuthored: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentPublished: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentReviewed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationCaptured: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationVisible: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  extendedAttributes: Schema.optionalKey(Schema.Array(ExtendedAttributeSchema)),
  externalGuid: Schema.optionalKey(Schema.String),
  foreignSyndicationAPIUrl: Schema.optionalKey(Schema.String),
  hash: Schema.optionalKey(Schema.String),
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  language: Schema.optionalKey(LanguageSchema),
  mediaType: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(SourceSchema),
  sourceUrl: Schema.optionalKey(Schema.String),
  targetUrl: Schema.optionalKey(Schema.String),
  width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type InfographicSchema = Schema.Schema.Type<typeof InfographicSchema>

export const InfographicWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(InfographicSchema)),
})

export type InfographicWrappedSchema = Schema.Schema.Type<typeof InfographicWrappedSchema>

export const LanguageWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(LanguageSchema)),
})

export type LanguageWrappedSchema = Schema.Schema.Type<typeof LanguageWrappedSchema>

export const MediaItemSchema = Schema.Struct({
  campaigns: Schema.optionalKey(Schema.Array(CampaignSchema)),
  createdBy: Schema.optionalKey(Schema.String),
  customAttributionUrl: Schema.optionalKey(Schema.String),
  customPreviewUrl: Schema.optionalKey(Schema.String),
  customThumbnailUrl: Schema.optionalKey(Schema.String),
  dateContentAuthored: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentPublished: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentReviewed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationCaptured: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationVisible: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  extendedAttributes: Schema.optionalKey(Schema.Array(ExtendedAttributeSchema)),
  externalGuid: Schema.optionalKey(Schema.String),
  foreignSyndicationAPIUrl: Schema.optionalKey(Schema.String),
  hash: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  language: Schema.optionalKey(LanguageSchema),
  mediaType: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(SourceSchema),
  sourceUrl: Schema.optionalKey(Schema.String),
  targetUrl: Schema.optionalKey(Schema.String),
})

export type MediaItemSchema = Schema.Schema.Type<typeof MediaItemSchema>

export const MediaItemWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(MediaItemSchema)),
})

export type MediaItemWrappedSchema = Schema.Schema.Type<typeof MediaItemWrappedSchema>

export const MediaTypeHolderSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type MediaTypeHolderSchema = Schema.Schema.Type<typeof MediaTypeHolderSchema>

export const MediaTypeHolderWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(MediaTypeHolderSchema)),
})

export type MediaTypeHolderWrappedSchema = Schema.Schema.Type<typeof MediaTypeHolderWrappedSchema>

export const MessageWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(MessageSchema)),
})

export type MessageWrappedSchema = Schema.Schema.Type<typeof MessageWrappedSchema>

export const MetaWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(MetaSchema)),
})

export type MetaWrappedSchema = Schema.Schema.Type<typeof MetaWrappedSchema>

export const PDFSchema = Schema.Struct({
  campaigns: Schema.optionalKey(Schema.Array(CampaignSchema)),
  createdBy: Schema.optionalKey(Schema.String),
  customAttributionUrl: Schema.optionalKey(Schema.String),
  customPreviewUrl: Schema.optionalKey(Schema.String),
  customThumbnailUrl: Schema.optionalKey(Schema.String),
  dateContentAuthored: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentPublished: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentReviewed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationCaptured: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationVisible: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  extendedAttributes: Schema.optionalKey(Schema.Array(ExtendedAttributeSchema)),
  externalGuid: Schema.optionalKey(Schema.String),
  foreignSyndicationAPIUrl: Schema.optionalKey(Schema.String),
  hash: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  language: Schema.optionalKey(LanguageSchema),
  mediaType: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(SourceSchema),
  sourceUrl: Schema.optionalKey(Schema.String),
  targetUrl: Schema.optionalKey(Schema.String),
})

export type PDFSchema = Schema.Schema.Type<typeof PDFSchema>

export const PDFWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(PDFSchema)),
})

export type PDFWrappedSchema = Schema.Schema.Type<typeof PDFWrappedSchema>

export const PaginationWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(PaginationSchema)),
})

export type PaginationWrappedSchema = Schema.Schema.Type<typeof PaginationWrappedSchema>

export const ResourceWrappedSchema = Schema.Unknown

export type ResourceWrappedSchema = Schema.Schema.Type<typeof ResourceWrappedSchema>

export const SourceWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(SourceSchema)),
})

export type SourceWrappedSchema = Schema.Schema.Type<typeof SourceWrappedSchema>

export const SyndicateMarshallerSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  mediaType: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  sourceUrl: Schema.optionalKey(Schema.String),
})

export type SyndicateMarshallerSchema = Schema.Schema.Type<typeof SyndicateMarshallerSchema>

export const SyndicateMarshallerWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(SyndicateMarshallerSchema)),
})

export type SyndicateMarshallerWrappedSchema = Schema.Schema.Type<
  typeof SyndicateMarshallerWrappedSchema
>

export const TagLanguageMarshallerSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  isActive: Schema.optionalKey(Schema.Boolean),
  isoCode: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type TagLanguageMarshallerSchema = Schema.Schema.Type<typeof TagLanguageMarshallerSchema>

export const TagLanguageMarshallerWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(TagLanguageMarshallerSchema)),
})

export type TagLanguageMarshallerWrappedSchema = Schema.Schema.Type<
  typeof TagLanguageMarshallerWrappedSchema
>

export const TagTypeMarshallerSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
})

export type TagTypeMarshallerSchema = Schema.Schema.Type<typeof TagTypeMarshallerSchema>

export const TagMarshallerSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  language: Schema.optionalKey(TagLanguageMarshallerSchema),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(TagTypeMarshallerSchema),
})

export type TagMarshallerSchema = Schema.Schema.Type<typeof TagMarshallerSchema>

export const TagMarshallerWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(TagMarshallerSchema)),
})

export type TagMarshallerWrappedSchema = Schema.Schema.Type<typeof TagMarshallerWrappedSchema>

export const TagTypeMarshallerWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(TagTypeMarshallerSchema)),
})

export type TagTypeMarshallerWrappedSchema = Schema.Schema.Type<
  typeof TagTypeMarshallerWrappedSchema
>

export const TwitterAccountSchema = Schema.Unknown

export type TwitterAccountSchema = Schema.Schema.Type<typeof TwitterAccountSchema>

export const TweetSchema = Schema.Struct({
  account: Schema.optionalKey(TwitterAccountSchema),
  campaigns: Schema.optionalKey(Schema.Array(CampaignSchema)),
  createdBy: Schema.optionalKey(Schema.String),
  customAttributionUrl: Schema.optionalKey(Schema.String),
  customPreviewUrl: Schema.optionalKey(Schema.String),
  customThumbnailUrl: Schema.optionalKey(Schema.String),
  dateContentAuthored: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentPublished: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentReviewed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationCaptured: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationVisible: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  extendedAttributes: Schema.optionalKey(Schema.Array(ExtendedAttributeSchema)),
  externalGuid: Schema.optionalKey(Schema.String),
  foreignSyndicationAPIUrl: Schema.optionalKey(Schema.String),
  hash: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  language: Schema.optionalKey(LanguageSchema),
  mediaType: Schema.optionalKey(Schema.String),
  mediaUrl: Schema.optionalKey(Schema.String),
  messageText: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(SourceSchema),
  sourceUrl: Schema.optionalKey(Schema.String),
  targetUrl: Schema.optionalKey(Schema.String),
  tweetDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  tweetId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  videoVariantUrl: Schema.optionalKey(Schema.String),
})

export type TweetSchema = Schema.Schema.Type<typeof TweetSchema>

export const TweetWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(TweetSchema)),
})

export type TweetWrappedSchema = Schema.Schema.Type<typeof TweetWrappedSchema>

export const VideoSchema = Schema.Struct({
  campaigns: Schema.optionalKey(Schema.Array(CampaignSchema)),
  createdBy: Schema.optionalKey(Schema.String),
  customAttributionUrl: Schema.optionalKey(Schema.String),
  customPreviewUrl: Schema.optionalKey(Schema.String),
  customThumbnailUrl: Schema.optionalKey(Schema.String),
  dateContentAuthored: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentPublished: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentReviewed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationCaptured: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationVisible: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  extendedAttributes: Schema.optionalKey(Schema.Array(ExtendedAttributeSchema)),
  externalGuid: Schema.optionalKey(Schema.String),
  foreignSyndicationAPIUrl: Schema.optionalKey(Schema.String),
  hash: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  language: Schema.optionalKey(LanguageSchema),
  mediaType: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(SourceSchema),
  sourceUrl: Schema.optionalKey(Schema.String),
  targetUrl: Schema.optionalKey(Schema.String),
})

export type VideoSchema = Schema.Schema.Type<typeof VideoSchema>

export const VideoWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(VideoSchema)),
})

export type VideoWrappedSchema = Schema.Schema.Type<typeof VideoWrappedSchema>

export const YoutubeMetadataSchema = Schema.Struct({})

export type YoutubeMetadataSchema = Schema.Schema.Type<typeof YoutubeMetadataSchema>

export const YoutubeMetadataWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(YoutubeMetadataSchema)),
})

export type YoutubeMetadataWrappedSchema = Schema.Schema.Type<typeof YoutubeMetadataWrappedSchema>

export const TestSchema = Schema.Unknown

export type TestSchema = Schema.Schema.Type<typeof TestSchema>
