import * as z from 'zod'

export const AlternateImageSchema = z.object({
  height: z.int32().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
  url: z.string().exactOptional(),
  width: z.int32().exactOptional(),
})

export type AlternateImageSchema = z.infer<typeof AlternateImageSchema>

export const MessageSchema = z.object({
  errorCode: z.string().exactOptional(),
  errorDetail: z.string().exactOptional(),
  errorMessage: z.string().exactOptional(),
  userMessage: z.string().exactOptional(),
})

export type MessageSchema = z.infer<typeof MessageSchema>

export const PaginationSchema = z.object({
  count: z.int().exactOptional(),
  currentUrl: z.string().exactOptional(),
  max: z.int().exactOptional(),
  nextUrl: z.string().exactOptional(),
  offset: z.int().exactOptional(),
  pageNum: z.int().exactOptional(),
  previousUrl: z.string().exactOptional(),
  sort: z.string().exactOptional(),
  total: z.int().exactOptional(),
  totalPages: z.int().exactOptional(),
})

export type PaginationSchema = z.infer<typeof PaginationSchema>

export const MetaSchema = z.object({
  messages: z.array(MessageSchema).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
  status: z.int().exactOptional(),
})

export type MetaSchema = z.infer<typeof MetaSchema>

export const AlternateImageWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(AlternateImageSchema).exactOptional(),
})

export type AlternateImageWrappedSchema = z.infer<typeof AlternateImageWrappedSchema>

export const SourceSchema = z.object({
  acronym: z.string().exactOptional(),
  contactEmail: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  largeLogoUrl: z.string().exactOptional(),
  name: z.string().exactOptional(),
  smallLogoUrl: z.string().exactOptional(),
  websiteUrl: z.string().exactOptional(),
})

export type SourceSchema = z.infer<typeof SourceSchema>

export const CampaignSchema = z.object({
  contactEmail: z.string().exactOptional(),
  description: z.string().exactOptional(),
  endDate: z.iso.date().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
  source: SourceSchema.exactOptional(),
  startDate: z.iso.date().exactOptional(),
})

export type CampaignSchema = z.infer<typeof CampaignSchema>

export const CampaignWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(CampaignSchema).exactOptional(),
})

export type CampaignWrappedSchema = z.infer<typeof CampaignWrappedSchema>

export const ExtendedAttributeSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type ExtendedAttributeSchema = z.infer<typeof ExtendedAttributeSchema>

export const LanguageSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  isActive: z.boolean().exactOptional(),
  isoCode: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type LanguageSchema = z.infer<typeof LanguageSchema>

export const CollectionSchema = z.object({
  campaigns: z.array(CampaignSchema).exactOptional(),
  createdBy: z.string().exactOptional(),
  customAttributionUrl: z.string().exactOptional(),
  customPreviewUrl: z.string().exactOptional(),
  customThumbnailUrl: z.string().exactOptional(),
  dateContentAuthored: z.iso.date().exactOptional(),
  dateContentPublished: z.iso.date().exactOptional(),
  dateContentReviewed: z.iso.date().exactOptional(),
  dateContentUpdated: z.iso.date().exactOptional(),
  dateSyndicationCaptured: z.iso.date().exactOptional(),
  dateSyndicationUpdated: z.iso.date().exactOptional(),
  dateSyndicationVisible: z.iso.date().exactOptional(),
  description: z.string().exactOptional(),
  extendedAttributes: z.array(ExtendedAttributeSchema).exactOptional(),
  externalGuid: z.string().exactOptional(),
  foreignSyndicationAPIUrl: z.string().exactOptional(),
  hash: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  language: LanguageSchema.exactOptional(),
  mediaType: z.string().exactOptional(),
  name: z.string().exactOptional(),
  source: SourceSchema.exactOptional(),
  sourceUrl: z.string().exactOptional(),
  targetUrl: z.string().exactOptional(),
})

export type CollectionSchema = z.infer<typeof CollectionSchema>

export const CollectionWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(CollectionSchema).exactOptional(),
})

export type CollectionWrappedSchema = z.infer<typeof CollectionWrappedSchema>

export const ExtendedAttributeWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(ExtendedAttributeSchema).exactOptional(),
})

export type ExtendedAttributeWrappedSchema = z.infer<typeof ExtendedAttributeWrappedSchema>

export const HtmlSchema = z.object({
  campaigns: z.array(CampaignSchema).exactOptional(),
  createdBy: z.string().exactOptional(),
  customAttributionUrl: z.string().exactOptional(),
  customPreviewUrl: z.string().exactOptional(),
  customThumbnailUrl: z.string().exactOptional(),
  dateContentAuthored: z.iso.date().exactOptional(),
  dateContentPublished: z.iso.date().exactOptional(),
  dateContentReviewed: z.iso.date().exactOptional(),
  dateContentUpdated: z.iso.date().exactOptional(),
  dateSyndicationCaptured: z.iso.date().exactOptional(),
  dateSyndicationUpdated: z.iso.date().exactOptional(),
  dateSyndicationVisible: z.iso.date().exactOptional(),
  description: z.string().exactOptional(),
  extendedAttributes: z.array(ExtendedAttributeSchema).exactOptional(),
  externalGuid: z.string().exactOptional(),
  foreignSyndicationAPIUrl: z.string().exactOptional(),
  hash: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  language: LanguageSchema.exactOptional(),
  mediaType: z.string().exactOptional(),
  name: z.string().exactOptional(),
  source: SourceSchema.exactOptional(),
  sourceUrl: z.string().exactOptional(),
  targetUrl: z.string().exactOptional(),
})

export type HtmlSchema = z.infer<typeof HtmlSchema>

export const HtmlWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(HtmlSchema).exactOptional(),
})

export type HtmlWrappedSchema = z.infer<typeof HtmlWrappedSchema>

export const ImageSchema = z.object({
  campaigns: z.array(CampaignSchema).exactOptional(),
  createdBy: z.string().exactOptional(),
  customAttributionUrl: z.string().exactOptional(),
  customPreviewUrl: z.string().exactOptional(),
  customThumbnailUrl: z.string().exactOptional(),
  dateContentAuthored: z.iso.date().exactOptional(),
  dateContentPublished: z.iso.date().exactOptional(),
  dateContentReviewed: z.iso.date().exactOptional(),
  dateContentUpdated: z.iso.date().exactOptional(),
  dateSyndicationCaptured: z.iso.date().exactOptional(),
  dateSyndicationUpdated: z.iso.date().exactOptional(),
  dateSyndicationVisible: z.iso.date().exactOptional(),
  description: z.string().exactOptional(),
  extendedAttributes: z.array(ExtendedAttributeSchema).exactOptional(),
  externalGuid: z.string().exactOptional(),
  foreignSyndicationAPIUrl: z.string().exactOptional(),
  hash: z.string().exactOptional(),
  height: z.int32().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  language: LanguageSchema.exactOptional(),
  mediaType: z.string().exactOptional(),
  name: z.string().exactOptional(),
  source: SourceSchema.exactOptional(),
  sourceUrl: z.string().exactOptional(),
  targetUrl: z.string().exactOptional(),
  width: z.int32().exactOptional(),
})

export type ImageSchema = z.infer<typeof ImageSchema>

export const ImageWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(ImageSchema).exactOptional(),
})

export type ImageWrappedSchema = z.infer<typeof ImageWrappedSchema>

export const InfographicSchema = z.object({
  campaigns: z.array(CampaignSchema).exactOptional(),
  createdBy: z.string().exactOptional(),
  customAttributionUrl: z.string().exactOptional(),
  customPreviewUrl: z.string().exactOptional(),
  customThumbnailUrl: z.string().exactOptional(),
  dateContentAuthored: z.iso.date().exactOptional(),
  dateContentPublished: z.iso.date().exactOptional(),
  dateContentReviewed: z.iso.date().exactOptional(),
  dateContentUpdated: z.iso.date().exactOptional(),
  dateSyndicationCaptured: z.iso.date().exactOptional(),
  dateSyndicationUpdated: z.iso.date().exactOptional(),
  dateSyndicationVisible: z.iso.date().exactOptional(),
  description: z.string().exactOptional(),
  extendedAttributes: z.array(ExtendedAttributeSchema).exactOptional(),
  externalGuid: z.string().exactOptional(),
  foreignSyndicationAPIUrl: z.string().exactOptional(),
  hash: z.string().exactOptional(),
  height: z.int32().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  language: LanguageSchema.exactOptional(),
  mediaType: z.string().exactOptional(),
  name: z.string().exactOptional(),
  source: SourceSchema.exactOptional(),
  sourceUrl: z.string().exactOptional(),
  targetUrl: z.string().exactOptional(),
  width: z.int32().exactOptional(),
})

export type InfographicSchema = z.infer<typeof InfographicSchema>

export const InfographicWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(InfographicSchema).exactOptional(),
})

export type InfographicWrappedSchema = z.infer<typeof InfographicWrappedSchema>

export const LanguageWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(LanguageSchema).exactOptional(),
})

export type LanguageWrappedSchema = z.infer<typeof LanguageWrappedSchema>

export const MediaItemSchema = z.object({
  campaigns: z.array(CampaignSchema).exactOptional(),
  createdBy: z.string().exactOptional(),
  customAttributionUrl: z.string().exactOptional(),
  customPreviewUrl: z.string().exactOptional(),
  customThumbnailUrl: z.string().exactOptional(),
  dateContentAuthored: z.iso.date().exactOptional(),
  dateContentPublished: z.iso.date().exactOptional(),
  dateContentReviewed: z.iso.date().exactOptional(),
  dateContentUpdated: z.iso.date().exactOptional(),
  dateSyndicationCaptured: z.iso.date().exactOptional(),
  dateSyndicationUpdated: z.iso.date().exactOptional(),
  dateSyndicationVisible: z.iso.date().exactOptional(),
  description: z.string().exactOptional(),
  extendedAttributes: z.array(ExtendedAttributeSchema).exactOptional(),
  externalGuid: z.string().exactOptional(),
  foreignSyndicationAPIUrl: z.string().exactOptional(),
  hash: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  language: LanguageSchema.exactOptional(),
  mediaType: z.string().exactOptional(),
  name: z.string().exactOptional(),
  source: SourceSchema.exactOptional(),
  sourceUrl: z.string().exactOptional(),
  targetUrl: z.string().exactOptional(),
})

export type MediaItemSchema = z.infer<typeof MediaItemSchema>

export const MediaItemWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(MediaItemSchema).exactOptional(),
})

export type MediaItemWrappedSchema = z.infer<typeof MediaItemWrappedSchema>

export const MediaTypeHolderSchema = z.object({
  description: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type MediaTypeHolderSchema = z.infer<typeof MediaTypeHolderSchema>

export const MediaTypeHolderWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(MediaTypeHolderSchema).exactOptional(),
})

export type MediaTypeHolderWrappedSchema = z.infer<typeof MediaTypeHolderWrappedSchema>

export const MessageWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(MessageSchema).exactOptional(),
})

export type MessageWrappedSchema = z.infer<typeof MessageWrappedSchema>

export const MetaWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(MetaSchema).exactOptional(),
})

export type MetaWrappedSchema = z.infer<typeof MetaWrappedSchema>

export const PDFSchema = z.object({
  campaigns: z.array(CampaignSchema).exactOptional(),
  createdBy: z.string().exactOptional(),
  customAttributionUrl: z.string().exactOptional(),
  customPreviewUrl: z.string().exactOptional(),
  customThumbnailUrl: z.string().exactOptional(),
  dateContentAuthored: z.iso.date().exactOptional(),
  dateContentPublished: z.iso.date().exactOptional(),
  dateContentReviewed: z.iso.date().exactOptional(),
  dateContentUpdated: z.iso.date().exactOptional(),
  dateSyndicationCaptured: z.iso.date().exactOptional(),
  dateSyndicationUpdated: z.iso.date().exactOptional(),
  dateSyndicationVisible: z.iso.date().exactOptional(),
  description: z.string().exactOptional(),
  extendedAttributes: z.array(ExtendedAttributeSchema).exactOptional(),
  externalGuid: z.string().exactOptional(),
  foreignSyndicationAPIUrl: z.string().exactOptional(),
  hash: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  language: LanguageSchema.exactOptional(),
  mediaType: z.string().exactOptional(),
  name: z.string().exactOptional(),
  source: SourceSchema.exactOptional(),
  sourceUrl: z.string().exactOptional(),
  targetUrl: z.string().exactOptional(),
})

export type PDFSchema = z.infer<typeof PDFSchema>

export const PDFWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(PDFSchema).exactOptional(),
})

export type PDFWrappedSchema = z.infer<typeof PDFWrappedSchema>

export const PaginationWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(PaginationSchema).exactOptional(),
})

export type PaginationWrappedSchema = z.infer<typeof PaginationWrappedSchema>

export const ResourceWrappedSchema = z.any()

export type ResourceWrappedSchema = z.infer<typeof ResourceWrappedSchema>

export const SourceWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(SourceSchema).exactOptional(),
})

export type SourceWrappedSchema = z.infer<typeof SourceWrappedSchema>

export const SyndicateMarshallerSchema = z.object({
  content: z.string().exactOptional(),
  description: z.string().exactOptional(),
  id: z.int().exactOptional(),
  mediaType: z.string().exactOptional(),
  name: z.string().exactOptional(),
  sourceUrl: z.string().exactOptional(),
})

export type SyndicateMarshallerSchema = z.infer<typeof SyndicateMarshallerSchema>

export const SyndicateMarshallerWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(SyndicateMarshallerSchema).exactOptional(),
})

export type SyndicateMarshallerWrappedSchema = z.infer<typeof SyndicateMarshallerWrappedSchema>

export const TagLanguageMarshallerSchema = z.object({
  id: z.int().exactOptional(),
  isActive: z.boolean().exactOptional(),
  isoCode: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type TagLanguageMarshallerSchema = z.infer<typeof TagLanguageMarshallerSchema>

export const TagLanguageMarshallerWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(TagLanguageMarshallerSchema).exactOptional(),
})

export type TagLanguageMarshallerWrappedSchema = z.infer<typeof TagLanguageMarshallerWrappedSchema>

export const TagTypeMarshallerSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
})

export type TagTypeMarshallerSchema = z.infer<typeof TagTypeMarshallerSchema>

export const TagMarshallerSchema = z.object({
  id: z.int().exactOptional(),
  language: TagLanguageMarshallerSchema.exactOptional(),
  name: z.string().exactOptional(),
  type: TagTypeMarshallerSchema.exactOptional(),
})

export type TagMarshallerSchema = z.infer<typeof TagMarshallerSchema>

export const TagMarshallerWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(TagMarshallerSchema).exactOptional(),
})

export type TagMarshallerWrappedSchema = z.infer<typeof TagMarshallerWrappedSchema>

export const TagTypeMarshallerWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(TagTypeMarshallerSchema).exactOptional(),
})

export type TagTypeMarshallerWrappedSchema = z.infer<typeof TagTypeMarshallerWrappedSchema>

export const TwitterAccountSchema = z.any()

export type TwitterAccountSchema = z.infer<typeof TwitterAccountSchema>

export const TweetSchema = z.object({
  account: TwitterAccountSchema.exactOptional(),
  campaigns: z.array(CampaignSchema).exactOptional(),
  createdBy: z.string().exactOptional(),
  customAttributionUrl: z.string().exactOptional(),
  customPreviewUrl: z.string().exactOptional(),
  customThumbnailUrl: z.string().exactOptional(),
  dateContentAuthored: z.iso.date().exactOptional(),
  dateContentPublished: z.iso.date().exactOptional(),
  dateContentReviewed: z.iso.date().exactOptional(),
  dateContentUpdated: z.iso.date().exactOptional(),
  dateSyndicationCaptured: z.iso.date().exactOptional(),
  dateSyndicationUpdated: z.iso.date().exactOptional(),
  dateSyndicationVisible: z.iso.date().exactOptional(),
  description: z.string().exactOptional(),
  extendedAttributes: z.array(ExtendedAttributeSchema).exactOptional(),
  externalGuid: z.string().exactOptional(),
  foreignSyndicationAPIUrl: z.string().exactOptional(),
  hash: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  language: LanguageSchema.exactOptional(),
  mediaType: z.string().exactOptional(),
  mediaUrl: z.string().exactOptional(),
  messageText: z.string().exactOptional(),
  name: z.string().exactOptional(),
  source: SourceSchema.exactOptional(),
  sourceUrl: z.string().exactOptional(),
  targetUrl: z.string().exactOptional(),
  tweetDate: z.iso.date().exactOptional(),
  tweetId: z.int32().exactOptional(),
  videoVariantUrl: z.string().exactOptional(),
})

export type TweetSchema = z.infer<typeof TweetSchema>

export const TweetWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(TweetSchema).exactOptional(),
})

export type TweetWrappedSchema = z.infer<typeof TweetWrappedSchema>

export const VideoSchema = z.object({
  campaigns: z.array(CampaignSchema).exactOptional(),
  createdBy: z.string().exactOptional(),
  customAttributionUrl: z.string().exactOptional(),
  customPreviewUrl: z.string().exactOptional(),
  customThumbnailUrl: z.string().exactOptional(),
  dateContentAuthored: z.iso.date().exactOptional(),
  dateContentPublished: z.iso.date().exactOptional(),
  dateContentReviewed: z.iso.date().exactOptional(),
  dateContentUpdated: z.iso.date().exactOptional(),
  dateSyndicationCaptured: z.iso.date().exactOptional(),
  dateSyndicationUpdated: z.iso.date().exactOptional(),
  dateSyndicationVisible: z.iso.date().exactOptional(),
  description: z.string().exactOptional(),
  extendedAttributes: z.array(ExtendedAttributeSchema).exactOptional(),
  externalGuid: z.string().exactOptional(),
  foreignSyndicationAPIUrl: z.string().exactOptional(),
  hash: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  language: LanguageSchema.exactOptional(),
  mediaType: z.string().exactOptional(),
  name: z.string().exactOptional(),
  source: SourceSchema.exactOptional(),
  sourceUrl: z.string().exactOptional(),
  targetUrl: z.string().exactOptional(),
})

export type VideoSchema = z.infer<typeof VideoSchema>

export const VideoWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(VideoSchema).exactOptional(),
})

export type VideoWrappedSchema = z.infer<typeof VideoWrappedSchema>

export const YoutubeMetadataSchema = z.object({})

export type YoutubeMetadataSchema = z.infer<typeof YoutubeMetadataSchema>

export const YoutubeMetadataWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(YoutubeMetadataSchema).exactOptional(),
})

export type YoutubeMetadataWrappedSchema = z.infer<typeof YoutubeMetadataWrappedSchema>

export const TestSchema = z.any()

export type TestSchema = z.infer<typeof TestSchema>
