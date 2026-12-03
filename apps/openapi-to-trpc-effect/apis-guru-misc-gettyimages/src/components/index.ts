import { Schema } from 'effect'

export const ExtendedLicensesSchema = Schema.Literals([
  'multiseat',
  'unlimited',
  'resale',
  'indemnification',
])

export type ExtendedLicensesSchema = Schema.Schema.Type<typeof ExtendedLicensesSchema>

export const AcquireAssetLicensesRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    extended_licenses: Schema.Array(ExtendedLicensesSchema),
    use_team_credits: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Defaults to false.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['extended_licenses', 'use_team_credits'].includes(key)),
  ),
)

export type AcquireAssetLicensesRequestSchema = Schema.Schema.Type<
  typeof AcquireAssetLicensesRequestSchema
>

export const BoardAssetSchema = Schema.StructWithRest(Schema.Struct({ asset_id: Schema.String }), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['asset_id'].includes(key))),
)

export type BoardAssetSchema = Schema.Schema.Type<typeof BoardAssetSchema>

export const AddBoardAssetsResultSchema = Schema.StructWithRest(
  Schema.Struct({
    assets_added: Schema.optionalKey(Schema.NullOr(Schema.Array(BoardAssetSchema))),
    assets_not_added: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['assets_added', 'assets_not_added'].includes(key)),
  ),
)

export type AddBoardAssetsResultSchema = Schema.Schema.Type<typeof AddBoardAssetsResultSchema>

export const AffiliateImageUrlsSchema = Schema.StructWithRest(
  Schema.Struct({
    large: Schema.optionalKey(Schema.NullOr(Schema.String)),
    large_height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    large_width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    medium: Schema.optionalKey(Schema.NullOr(Schema.String)),
    medium_height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    medium_width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    small: Schema.optionalKey(Schema.NullOr(Schema.String)),
    small_height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    small_width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'large',
        'large_height',
        'large_width',
        'medium',
        'medium_height',
        'medium_width',
        'small',
        'small_height',
        'small_width',
      ].includes(key),
    ),
  ),
)

export type AffiliateImageUrlsSchema = Schema.Schema.Type<typeof AffiliateImageUrlsSchema>

export const AffiliateImageSchema = Schema.StructWithRest(
  Schema.Struct({
    caption: Schema.optionalKey(Schema.NullOr(Schema.String)),
    destination_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    preview_urls: Schema.optionalKey(AffiliateImageUrlsSchema),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['caption', 'destination_url', 'id', 'preview_urls', 'title'].includes(key),
    ),
  ),
)

export type AffiliateImageSchema = Schema.Schema.Type<typeof AffiliateImageSchema>

export const AutoCorrectionsSchema = Schema.StructWithRest(
  Schema.Struct({ phrase: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['phrase'].includes(key))))

export type AutoCorrectionsSchema = Schema.Schema.Type<typeof AutoCorrectionsSchema>

export const AffiliateImageSearchResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    auto_corrections: Schema.optionalKey(AutoCorrectionsSchema),
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(AffiliateImageSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['auto_corrections', 'images'].includes(key)),
  ),
)

export type AffiliateImageSearchResponseSchema = Schema.Schema.Type<
  typeof AffiliateImageSearchResponseSchema
>

export const AffiliateSearchStyleSchema = Schema.Literals(['photography', 'vector']).annotate({
  description: 'Specifies the graphical style of images desired.',
})

export type AffiliateSearchStyleSchema = Schema.Schema.Type<typeof AffiliateSearchStyleSchema>

export const AffiliateVideoUrlsSchema = Schema.StructWithRest(
  Schema.Struct({
    large_motion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    large_still: Schema.optionalKey(Schema.NullOr(Schema.String)),
    medium_still: Schema.optionalKey(Schema.NullOr(Schema.String)),
    small_motion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    small_still: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['large_motion', 'large_still', 'medium_still', 'small_motion', 'small_still'].includes(key),
    ),
  ),
)

export type AffiliateVideoUrlsSchema = Schema.Schema.Type<typeof AffiliateVideoUrlsSchema>

export const AffiliateVideoSchema = Schema.StructWithRest(
  Schema.Struct({
    caption: Schema.optionalKey(Schema.NullOr(Schema.String)),
    clip_length: Schema.optionalKey(Schema.NullOr(Schema.String)),
    destination_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    preview_urls: Schema.optionalKey(AffiliateVideoUrlsSchema),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['caption', 'clip_length', 'destination_url', 'id', 'preview_urls', 'title'].includes(key),
    ),
  ),
)

export type AffiliateVideoSchema = Schema.Schema.Type<typeof AffiliateVideoSchema>

export const AffiliateVideoSearchResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    auto_corrections: Schema.optionalKey(AutoCorrectionsSchema),
    videos: Schema.optionalKey(Schema.NullOr(Schema.Array(AffiliateVideoSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['auto_corrections', 'videos'].includes(key)),
  ),
)

export type AffiliateVideoSearchResponseSchema = Schema.Schema.Type<
  typeof AffiliateVideoSearchResponseSchema
>

export const AgeOfPeopleFilterTypeSchema = Schema.Literals([
  'newborn',
  'baby',
  'child',
  'teenager',
  'young_adult',
  'adult',
  'adults_only',
  'mature_adult',
  'senior_adult',
  '0-1_months',
  '2-5_months',
  '6-11_months',
  '12-17_months',
  '18-23_months',
  '2-3_years',
  '4-5_years',
  '6-7_years',
  '8-9_years',
  '10-11_years',
  '12-13_years',
  '14-15_years',
  '16-17_years',
  '18-19_years',
  '20-24_years',
  '20-29_years',
  '25-29_years',
  '30-34_years',
  '30-39_years',
  '35-39_years',
  '40-44_years',
  '40-49_years',
  '45-49_years',
  '50-54_years',
  '50-59_years',
  '55-59_years',
  '60-64_years',
  '60-69_years',
  '65-69_years',
  '70-79_years',
  '80-89_years',
  '90_plus_years',
  '100_over',
])

export type AgeOfPeopleFilterTypeSchema = Schema.Schema.Type<typeof AgeOfPeopleFilterTypeSchema>

export const AllowedUseSchema = Schema.StructWithRest(
  Schema.Struct({
    how_can_i_use_it: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Indicates how the asset can be used' }),
    ),
    release_info: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Indicates release status' }),
    ),
    usage_restrictions: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Indicates asset usage restriction, if any',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['how_can_i_use_it', 'release_info', 'usage_restrictions'].includes(key),
    ),
  ),
)

export type AllowedUseSchema = Schema.Schema.Type<typeof AllowedUseSchema>

export const ArtistSchema = Schema.StructWithRest(
  Schema.Struct({ name: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))

export type ArtistSchema = Schema.Schema.Type<typeof ArtistSchema>

export const ArtistsImageSearchFieldValuesSchema = Schema.Literals([
  'id',
  'allowed_use',
  'alternative_ids',
  'artist',
  'asset_family',
  'asset_type',
  'call_for_image',
  'caption',
  'collection_id',
  'collection_code',
  'collection_name',
  'comp',
  'copyright',
  'date_created',
  'date_submitted',
  'detail_set',
  'display_set',
  'editorial_segments',
  'event_ids',
  'graphical_style',
  'keywords',
  'license_model',
  'max_dimensions',
  'orientation',
  'preview',
  'product_types',
  'quality_rank',
  'referral_destinations',
  'summary_set',
  'thumb',
  'title',
])

export type ArtistsImageSearchFieldValuesSchema = Schema.Schema.Type<
  typeof ArtistsImageSearchFieldValuesSchema
>

export const ArtistsVideoSearchFieldValuesSchema = Schema.Literals([
  'id',
  'allowed_use',
  'alternative_ids',
  'artist',
  'asset_family',
  'asset_type',
  'call_for_image',
  'caption',
  'clip_length',
  'collection_id',
  'collection_code',
  'collection_name',
  'comp',
  'copyright',
  'date_created',
  'date_submitted',
  'detail_set',
  'display_set',
  'editorial_segments',
  'event_ids',
  'graphical_style',
  'keywords',
  'license_model',
  'max_dimensions',
  'orientation',
  'preview',
  'product_types',
  'quality_rank',
  'referral_destinations',
  'summary_set',
  'thumb',
  'title',
])

export type ArtistsVideoSearchFieldValuesSchema = Schema.Schema.Type<
  typeof ArtistsVideoSearchFieldValuesSchema
>

export const DisplaySizeSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['name', 'uri'].includes(key))),
)

export type DisplaySizeSchema = Schema.Schema.Type<typeof DisplaySizeSchema>

export const AssetSchema = Schema.StructWithRest(
  Schema.Struct({
    asset_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    date_added: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    display_sizes: Schema.optionalKey(Schema.NullOr(Schema.Array(DisplaySizeSchema))),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['asset_type', 'date_added', 'display_sizes', 'id'].includes(key),
    ),
  ),
)

export type AssetSchema = Schema.Schema.Type<typeof AssetSchema>

export const ChangedAssetDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    asset_changed_utc_datetime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Contains the date of the asset change.' }),
    ),
    asset_lifecycle: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Contains the type of change this asset change is. (i.e. "New," "Updated" or "Deleted")',
      }),
    ),
    asset_type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Contains the type of asset this asset change is (i.e. "Image").',
      }),
    ),
    id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Contains the Id for the asset change.',
      }),
    ),
    uri: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Contains the asset download URL for assets with an AssetLifecycle of "New."',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['asset_changed_utc_datetime', 'asset_lifecycle', 'asset_type', 'id', 'uri'].includes(key),
    ),
  ),
)

export type ChangedAssetDetailSchema = Schema.Schema.Type<typeof ChangedAssetDetailSchema>

export const AssetChangesSchema = Schema.StructWithRest(
  Schema.Struct({
    change_set_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Contains the identifier for the change-set resource. Passed into ConfirmAssetChanges requests to confirm receipt of the asset changes in the response.',
      }),
    ),
    changed_assets: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ChangedAssetDetailSchema)).annotate({
        description: 'Contains a list of ChangedAssetList results for the query.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['change_set_id', 'changed_assets'].includes(key)),
  ),
)

export type AssetChangesSchema = Schema.Schema.Type<typeof AssetChangesSchema>

export const AssetDownloadHistoryResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    downloads: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['downloads', 'id'].includes(key)),
  ),
)

export type AssetDownloadHistoryResultsSchema = Schema.Schema.Type<
  typeof AssetDownloadHistoryResultsSchema
>

export const AssetEventSchema = Schema.StructWithRest(
  Schema.Struct({
    asset_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    email_address: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timestamp: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['asset_id', 'email_address', 'timestamp'].includes(key)),
  ),
)

export type AssetEventSchema = Schema.Schema.Type<typeof AssetEventSchema>

export const AssetFamilySchema = Schema.Literals(['NotSet', 'Editorial', 'Creative', 'Both'])

export type AssetFamilySchema = Schema.Schema.Type<typeof AssetFamilySchema>

export const AssetIdFromOrderSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))

export type AssetIdFromOrderSchema = Schema.Schema.Type<typeof AssetIdFromOrderSchema>

export const AssetLicenseNameSchema = Schema.Literals([
  'Standard',
  'Multiseat',
  'Unlimited',
  'Resale',
  'Indemnification',
])

export type AssetLicenseNameSchema = Schema.Schema.Type<typeof AssetLicenseNameSchema>

export const AssetLicensingResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    acquired_licenses: Schema.optionalKey(Schema.NullOr(Schema.Array(ExtendedLicensesSchema))),
    credits_used: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['acquired_licenses', 'credits_used'].includes(key)),
  ),
)

export type AssetLicensingResponseSchema = Schema.Schema.Type<typeof AssetLicensingResponseSchema>

export const AssetTypeSchema = Schema.Literals(['NotSet', 'Image', 'Film', 'Music'])

export type AssetTypeSchema = Schema.Schema.Type<typeof AssetTypeSchema>

export const AssociatedVideoDetailFieldValuesSchema = Schema.Literals([
  'allowed_use',
  'artist',
  'aspect_ratio',
  'asset_family',
  'call_for_image',
  'caption',
  'clip_length',
  'collection_code',
  'collection_id',
  'collection_name',
  'color_type',
  'comp',
  'copyright',
  'date_created',
  'date_submitted',
  'detail_set',
  'display_set',
  'download_product',
  'download_sizes',
  'editorial_segments',
  'entity_details',
  'era',
  'event_ids',
  'id',
  'istock_collection',
  'keywords',
  'largest_downloads',
  'license_model',
  'mastered_to',
  'orientation',
  'originally_shot_on',
  'preview',
  'product_types',
  'quality_rank',
  'referral_destinations',
  'shot_speed',
  'source',
  'summary_set',
  'thumb',
  'title',
  'istock_licenses',
])

export type AssociatedVideoDetailFieldValuesSchema = Schema.Schema.Type<
  typeof AssociatedVideoDetailFieldValuesSchema
>

export const BlendedImageSortOrderSchema = Schema.Literals([
  'best_match',
  'most_popular',
  'newest',
  'random',
])

export type BlendedImageSortOrderSchema = Schema.Schema.Type<typeof BlendedImageSortOrderSchema>

export const VideoSearchItemDisplaySizeSchema = Schema.StructWithRest(
  Schema.Struct({
    aspect_ratio: Schema.optionalKey(Schema.NullOr(Schema.String)),
    is_watermarked: Schema.optionalKey(Schema.Boolean),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['aspect_ratio', 'is_watermarked', 'name', 'uri'].includes(key),
    ),
  ),
)

export type VideoSearchItemDisplaySizeSchema = Schema.Schema.Type<
  typeof VideoSearchItemDisplaySizeSchema
>

export const IStockLicenseSchema = Schema.StructWithRest(
  Schema.Struct({
    credits: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    license_type: Schema.optionalKey(AssetLicenseNameSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['credits', 'license_type'].includes(key)),
  ),
)

export type IStockLicenseSchema = Schema.Schema.Type<typeof IStockLicenseSchema>

export const KeywordSchema = Schema.StructWithRest(
  Schema.Struct({
    entity_types: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    entity_uris: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    keyword_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    relevance: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    text: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['entity_types', 'entity_uris', 'keyword_id', 'relevance', 'text', 'type'].includes(key),
    ),
  ),
)

export type KeywordSchema = Schema.Schema.Type<typeof KeywordSchema>

export const DownloadSchema = Schema.StructWithRest(
  Schema.Struct({
    agreement_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    product_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    product_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['agreement_name', 'product_id', 'product_type', 'uri'].includes(key),
    ),
  ),
)

export type DownloadSchema = Schema.Schema.Type<typeof DownloadSchema>

export const ReferralDestinationSchema = Schema.StructWithRest(
  Schema.Struct({
    site_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['site_name', 'uri'].includes(key)),
  ),
)

export type ReferralDestinationSchema = Schema.Schema.Type<typeof ReferralDestinationSchema>

export const BlendedVideoSearchItemSchema = Schema.StructWithRest(
  Schema.Struct({
    allowed_use: Schema.optionalKey(AllowedUseSchema),
    artist: Schema.optionalKey(Schema.NullOr(Schema.String)),
    asset_family: Schema.optionalKey(Schema.NullOr(Schema.String)),
    caption: Schema.optionalKey(Schema.NullOr(Schema.String)),
    clip_length: Schema.optionalKey(Schema.NullOr(Schema.String)),
    collection_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
    collection_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    collection_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    color_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    copyright: Schema.optionalKey(Schema.NullOr(Schema.String)),
    date_created: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    display_sizes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(VideoSearchItemDisplaySizeSchema)),
    ),
    download_product: Schema.optionalKey(Schema.NullOr(Schema.String)),
    era: Schema.optionalKey(Schema.NullOr(Schema.String)),
    event_ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    istock_licenses: Schema.optionalKey(Schema.NullOr(Schema.Array(IStockLicenseSchema))),
    keywords: Schema.optionalKey(Schema.NullOr(Schema.Array(KeywordSchema))),
    largest_downloads: Schema.optionalKey(Schema.NullOr(Schema.Array(DownloadSchema))),
    license_model: Schema.optionalKey(Schema.NullOr(Schema.String)),
    mastered_to: Schema.optionalKey(Schema.NullOr(Schema.String)),
    originally_shot_on: Schema.optionalKey(Schema.NullOr(Schema.String)),
    product_types: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    referral_destinations: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ReferralDestinationSchema)),
    ),
    shot_speed: Schema.optionalKey(Schema.NullOr(Schema.String)),
    source: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'allowed_use',
        'artist',
        'asset_family',
        'caption',
        'clip_length',
        'collection_code',
        'collection_id',
        'collection_name',
        'color_type',
        'copyright',
        'date_created',
        'display_sizes',
        'download_product',
        'era',
        'event_ids',
        'id',
        'istock_licenses',
        'keywords',
        'largest_downloads',
        'license_model',
        'mastered_to',
        'originally_shot_on',
        'product_types',
        'referral_destinations',
        'shot_speed',
        'source',
        'title',
      ].includes(key),
    ),
  ),
)

export type BlendedVideoSearchItemSchema = Schema.Schema.Type<typeof BlendedVideoSearchItemSchema>

export const EntertainmentSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
)

export type EntertainmentSchema = Schema.Schema.Type<typeof EntertainmentSchema>

export const FacetEventSchema = Schema.StructWithRest(
  Schema.Struct({
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['date', 'id', 'name'].includes(key)),
  ),
)

export type FacetEventSchema = Schema.Schema.Type<typeof FacetEventSchema>

export const LocationSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
)

export type LocationSchema = Schema.Schema.Type<typeof LocationSchema>

export const SpecificPeopleSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
)

export type SpecificPeopleSchema = Schema.Schema.Type<typeof SpecificPeopleSchema>

export const SearchFacetsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    artists: Schema.optionalKey(Schema.NullOr(Schema.Array(ArtistSchema))),
    entertainment: Schema.optionalKey(Schema.NullOr(Schema.Array(EntertainmentSchema))),
    events: Schema.optionalKey(Schema.NullOr(Schema.Array(FacetEventSchema))),
    locations: Schema.optionalKey(Schema.NullOr(Schema.Array(LocationSchema))),
    specific_people: Schema.optionalKey(Schema.NullOr(Schema.Array(SpecificPeopleSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['artists', 'entertainment', 'events', 'locations', 'specific_people'].includes(key),
    ),
  ),
)

export type SearchFacetsResponseSchema = Schema.Schema.Type<typeof SearchFacetsResponseSchema>

export const RelatedSearchSchema = Schema.StructWithRest(
  Schema.Struct({
    phrase: Schema.optionalKey(Schema.NullOr(Schema.String)),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['phrase', 'url'].includes(key))),
)

export type RelatedSearchSchema = Schema.Schema.Type<typeof RelatedSearchSchema>

export const BlendedVideoSearchResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    facets: Schema.optionalKey(SearchFacetsResponseSchema),
    related_searches: Schema.optionalKey(Schema.NullOr(Schema.Array(RelatedSearchSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    videos: Schema.optionalKey(Schema.NullOr(Schema.Array(BlendedVideoSearchItemSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['facets', 'related_searches', 'result_count', 'videos'].includes(key),
    ),
  ),
)

export type BlendedVideoSearchResultsSchema = Schema.Schema.Type<
  typeof BlendedVideoSearchResultsSchema
>

export const BlendedVideosFieldValuesSchema = Schema.Literals([
  'allowed_use',
  'artist',
  'aspect_ratio',
  'asset_family',
  'call_for_image',
  'caption',
  'clip_length',
  'collection_code',
  'collection_id',
  'collection_name',
  'color_type',
  'comp',
  'copyright',
  'date_created',
  'date_submitted',
  'detail_set',
  'display_set',
  'download_product',
  'download_sizes',
  'editorial_segments',
  'entity_details',
  'era',
  'event_ids',
  'id',
  'istock_collection',
  'keywords',
  'largest_downloads',
  'license_model',
  'mastered_to',
  'object_name',
  'orientation',
  'originally_shot_on',
  'preview',
  'product_types',
  'quality_rank',
  'referral_destinations',
  'shot_speed',
  'source',
  'summary_set',
  'thumb',
  'title',
  'istock_licenses',
])

export type BlendedVideosFieldValuesSchema = Schema.Schema.Type<
  typeof BlendedVideosFieldValuesSchema
>

export const BoardCommentPermissionsSchema = Schema.StructWithRest(
  Schema.Struct({ can_add_comment: Schema.optionalKey(Schema.Boolean) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['can_add_comment'].includes(key)),
  ),
)

export type BoardCommentPermissionsSchema = Schema.Schema.Type<typeof BoardCommentPermissionsSchema>

export const BoardCreatedSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))

export type BoardCreatedSchema = Schema.Schema.Type<typeof BoardCreatedSchema>

export const LinksSchema = Schema.StructWithRest(
  Schema.Struct({
    invitation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    share: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['invitation', 'share'].includes(key)),
  ),
)

export type LinksSchema = Schema.Schema.Type<typeof LinksSchema>

export const BoardPermissionsSchema = Schema.StructWithRest(
  Schema.Struct({
    can_add_assets: Schema.optionalKey(Schema.Boolean),
    can_delete_board: Schema.optionalKey(Schema.Boolean),
    can_invite_to_board: Schema.optionalKey(Schema.Boolean),
    can_remove_assets: Schema.optionalKey(Schema.Boolean),
    can_update_description: Schema.optionalKey(Schema.Boolean),
    can_update_name: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'can_add_assets',
        'can_delete_board',
        'can_invite_to_board',
        'can_remove_assets',
        'can_update_description',
        'can_update_name',
      ].includes(key),
    ),
  ),
)

export type BoardPermissionsSchema = Schema.Schema.Type<typeof BoardPermissionsSchema>

export const BoardDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    asset_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    assets: Schema.optionalKey(Schema.NullOr(Schema.Array(AssetSchema))),
    comment_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    date_created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    date_last_updated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    links: Schema.optionalKey(LinksSchema),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    permissions: Schema.optionalKey(BoardPermissionsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'asset_count',
        'assets',
        'comment_count',
        'date_created',
        'date_last_updated',
        'description',
        'id',
        'links',
        'name',
        'permissions',
      ].includes(key),
    ),
  ),
)

export type BoardDetailSchema = Schema.Schema.Type<typeof BoardDetailSchema>

export const BoardInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'name'].includes(key)),
  ),
)

export type BoardInfoSchema = Schema.Schema.Type<typeof BoardInfoSchema>

export const BoardListBoardSchema = Schema.StructWithRest(
  Schema.Struct({
    asset_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    board_relationship: Schema.optionalKey(Schema.NullOr(Schema.String)),
    date_created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    date_last_updated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hero_asset: Schema.optionalKey(AssetSchema),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'asset_count',
        'board_relationship',
        'date_created',
        'date_last_updated',
        'description',
        'hero_asset',
        'id',
        'name',
      ].includes(key),
    ),
  ),
)

export type BoardListBoardSchema = Schema.Schema.Type<typeof BoardListBoardSchema>

export const BoardListSchema = Schema.StructWithRest(
  Schema.Struct({
    board_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    boards: Schema.optionalKey(Schema.NullOr(Schema.Array(BoardListBoardSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['board_count', 'boards'].includes(key)),
  ),
)

export type BoardListSchema = Schema.Schema.Type<typeof BoardListSchema>

export const BoardRelationshipSchema = Schema.Literals(['owned', 'invited'])

export type BoardRelationshipSchema = Schema.Schema.Type<typeof BoardRelationshipSchema>

export const BoardSortOrderSchema = Schema.Literals([
  'date_last_updated_descending',
  'date_last_updated_ascending',
  'name_ascending',
  'name_decending',
])

export type BoardSortOrderSchema = Schema.Schema.Type<typeof BoardSortOrderSchema>

export const ChannelSchema = Schema.StructWithRest(
  Schema.Struct({
    AssetChangeType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    AssetFamily: Schema.optionalKey(AssetFamilySchema),
    AssetType: Schema.optionalKey(AssetTypeSchema),
    ChannelId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    CreateDateUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    Metadata: Schema.optionalKey(Schema.NullOr(Schema.String)),
    NotificationCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    OldestChangeNotificationDateUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'AssetChangeType',
        'AssetFamily',
        'AssetType',
        'ChannelId',
        'CreateDateUtc',
        'Metadata',
        'NotificationCount',
        'OldestChangeNotificationDateUtc',
      ].includes(key),
    ),
  ),
)

export type ChannelSchema = Schema.Schema.Type<typeof ChannelSchema>

export const CollaboratorSchema = Schema.StructWithRest(
  Schema.Struct({
    first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['first_name', 'last_name'].includes(key)),
  ),
)

export type CollaboratorSchema = Schema.Schema.Type<typeof CollaboratorSchema>

export const CollectionSchema = Schema.StructWithRest(
  Schema.Struct({
    asset_family: Schema.optionalKey(Schema.NullOr(Schema.String)),
    code: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    license_model: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    product_types: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['asset_family', 'code', 'id', 'license_model', 'name', 'product_types'].includes(key),
    ),
  ),
)

export type CollectionSchema = Schema.Schema.Type<typeof CollectionSchema>

export const CollectionsFilterTypeSchema = Schema.Literals(['include', 'exclude'])

export type CollectionsFilterTypeSchema = Schema.Schema.Type<typeof CollectionsFilterTypeSchema>

export const CollectionsListSchema = Schema.StructWithRest(
  Schema.Struct({ collections: Schema.optionalKey(Schema.NullOr(Schema.Array(CollectionSchema))) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['collections'].includes(key))),
)

export type CollectionsListSchema = Schema.Schema.Type<typeof CollectionsListSchema>

export const CommentPermissionsSchema = Schema.StructWithRest(
  Schema.Struct({ can_delete_comment: Schema.optionalKey(Schema.Boolean) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['can_delete_comment'].includes(key)),
  ),
)

export type CommentPermissionsSchema = Schema.Schema.Type<typeof CommentPermissionsSchema>

export const CommentSchema = Schema.StructWithRest(
  Schema.Struct({
    created_by: Schema.optionalKey(CollaboratorSchema),
    date_created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    permissions: Schema.optionalKey(CommentPermissionsSchema),
    text: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['created_by', 'date_created', 'id', 'permissions', 'text'].includes(key),
    ),
  ),
)

export type CommentSchema = Schema.Schema.Type<typeof CommentSchema>

export const CommentCreatedSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))

export type CommentCreatedSchema = Schema.Schema.Type<typeof CommentCreatedSchema>

export const CommentRequestSchema = Schema.StructWithRest(
  Schema.Struct({ text: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['text'].includes(key))))

export type CommentRequestSchema = Schema.Schema.Type<typeof CommentRequestSchema>

export const CommentsListSchema = Schema.StructWithRest(
  Schema.Struct({
    comments: Schema.optionalKey(Schema.NullOr(Schema.Array(CommentSchema))),
    permissions: Schema.optionalKey(BoardCommentPermissionsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['comments', 'permissions'].includes(key)),
  ),
)

export type CommentsListSchema = Schema.Schema.Type<typeof CommentsListSchema>

export const CompositionsFilterTypeSchema = Schema.Literals([
  'abstract',
  'candid',
  'close_up',
  'copy_space',
  'cut_out',
  'full_frame',
  'full_length',
  'headshot',
  'looking_at_camera',
  'macro',
  'portrait',
  'sparse',
  'still_life',
  'three_quarter_length',
  'waist_up',
])

export type CompositionsFilterTypeSchema = Schema.Schema.Type<typeof CompositionsFilterTypeSchema>

export const ContributorSchema = Schema.StructWithRest(
  Schema.Struct({
    display_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: "The contributor's display name" }),
    ),
    member_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: "The contributor's member name" }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['display_name', 'member_name'].includes(key)),
    ),
  )
  .annotate({ description: 'Contributor information for an image or video' })

export type ContributorSchema = Schema.Schema.Type<typeof ContributorSchema>

export const CountrySchema = Schema.StructWithRest(
  Schema.Struct({
    iso_alpha_2: Schema.optionalKey(Schema.NullOr(Schema.String)),
    iso_alpha_3: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['iso_alpha_2', 'iso_alpha_3', 'name'].includes(key)),
  ),
)

export type CountrySchema = Schema.Schema.Type<typeof CountrySchema>

export const CountriesListSchema = Schema.StructWithRest(
  Schema.Struct({ countries: Schema.optionalKey(Schema.NullOr(Schema.Array(CountrySchema))) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['countries'].includes(key))),
)

export type CountriesListSchema = Schema.Schema.Type<typeof CountriesListSchema>

export const CreateImageSearchFacetsFieldsSchema = Schema.Literals(['artists', 'locations'])

export type CreateImageSearchFacetsFieldsSchema = Schema.Schema.Type<
  typeof CreateImageSearchFacetsFieldsSchema
>

export const CreateVideoSearchFacetsFieldsSchema = Schema.Literals(['artists', 'locations'])

export type CreateVideoSearchFacetsFieldsSchema = Schema.Schema.Type<
  typeof CreateVideoSearchFacetsFieldsSchema
>

export const ImageSearchItemDisplaySizeSchema = Schema.StructWithRest(
  Schema.Struct({
    is_watermarked: Schema.optionalKey(Schema.Boolean),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['is_watermarked', 'name', 'uri'].includes(key)),
  ),
)

export type ImageSearchItemDisplaySizeSchema = Schema.Schema.Type<
  typeof ImageSearchItemDisplaySizeSchema
>

export const MaxDimensionsSchema = Schema.StructWithRest(
  Schema.Struct({
    height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['height', 'width'].includes(key)),
  ),
)

export type MaxDimensionsSchema = Schema.Schema.Type<typeof MaxDimensionsSchema>

export const ImageSearchItemCreativeSchema = Schema.StructWithRest(
  Schema.Struct({
    allowed_use: Schema.optionalKey(AllowedUseSchema),
    alternative_ids: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
    artist: Schema.optionalKey(Schema.NullOr(Schema.String)),
    asset_family: Schema.optionalKey(Schema.NullOr(Schema.String)),
    call_for_image: Schema.optionalKey(Schema.Boolean),
    caption: Schema.optionalKey(Schema.NullOr(Schema.String)),
    collection_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
    collection_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    collection_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    color_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    copyright: Schema.optionalKey(Schema.NullOr(Schema.String)),
    date_camera_shot: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    date_created: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    display_sizes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ImageSearchItemDisplaySizeSchema)),
    ),
    download_product: Schema.optionalKey(Schema.NullOr(Schema.String)),
    graphical_style: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    keywords: Schema.optionalKey(Schema.NullOr(Schema.Array(KeywordSchema))),
    largest_downloads: Schema.optionalKey(Schema.NullOr(Schema.Array(DownloadSchema))),
    license_model: Schema.optionalKey(Schema.NullOr(Schema.String)),
    max_dimensions: Schema.optionalKey(MaxDimensionsSchema),
    orientation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    quality_rank: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    referral_destinations: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ReferralDestinationSchema)),
    ),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri_oembed: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'allowed_use',
        'alternative_ids',
        'artist',
        'asset_family',
        'call_for_image',
        'caption',
        'collection_code',
        'collection_id',
        'collection_name',
        'color_type',
        'copyright',
        'date_camera_shot',
        'date_created',
        'display_sizes',
        'download_product',
        'graphical_style',
        'id',
        'keywords',
        'largest_downloads',
        'license_model',
        'max_dimensions',
        'orientation',
        'quality_rank',
        'referral_destinations',
        'title',
        'uri_oembed',
      ].includes(key),
    ),
  ),
)

export type ImageSearchItemCreativeSchema = Schema.Schema.Type<typeof ImageSearchItemCreativeSchema>

export const CreativeImageSearchResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    auto_corrections: Schema.optionalKey(AutoCorrectionsSchema),
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(ImageSearchItemCreativeSchema))),
    related_searches: Schema.optionalKey(Schema.NullOr(Schema.Array(RelatedSearchSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['auto_corrections', 'images', 'related_searches', 'result_count'].includes(key),
    ),
  ),
)

export type CreativeImageSearchResultsSchema = Schema.Schema.Type<
  typeof CreativeImageSearchResultsSchema
>

export const CreativeImageSortOrderSchema = Schema.Literals([
  'best_match',
  'most_popular',
  'newest',
  'random',
])

export type CreativeImageSortOrderSchema = Schema.Schema.Type<typeof CreativeImageSortOrderSchema>

export const CreativeImagesFieldValuesSchema = Schema.Literals([
  'allowed_use',
  'alternative_ids',
  'artist',
  'asset_family',
  'call_for_image',
  'caption',
  'collection_code',
  'collection_id',
  'collection_name',
  'color_type',
  'comp',
  'copyright',
  'date_camera_shot',
  'date_created',
  'date_submitted',
  'detail_set',
  'display_set',
  'download_product',
  'download_sizes',
  'graphical_style',
  'id',
  'istock_collection',
  'keywords',
  'largest_downloads',
  'license_model',
  'max_dimensions',
  'orientation',
  'preview',
  'product_types',
  'quality_rank',
  'referral_destinations',
  'summary_set',
  'thumb',
  'title',
  'uri_oembed',
])

export type CreativeImagesFieldValuesSchema = Schema.Schema.Type<
  typeof CreativeImagesFieldValuesSchema
>

export const CreativeVideoSearchItemSchema = Schema.StructWithRest(
  Schema.Struct({
    allowed_use: Schema.optionalKey(AllowedUseSchema),
    artist: Schema.optionalKey(Schema.NullOr(Schema.String)),
    asset_family: Schema.optionalKey(Schema.NullOr(Schema.String)),
    caption: Schema.optionalKey(Schema.NullOr(Schema.String)),
    clip_length: Schema.optionalKey(Schema.NullOr(Schema.String)),
    collection_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
    collection_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    collection_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    color_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    copyright: Schema.optionalKey(Schema.NullOr(Schema.String)),
    date_created: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    display_sizes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(VideoSearchItemDisplaySizeSchema)),
    ),
    download_product: Schema.optionalKey(Schema.NullOr(Schema.String)),
    era: Schema.optionalKey(Schema.NullOr(Schema.String)),
    event_ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    istock_licenses: Schema.optionalKey(Schema.NullOr(Schema.Array(IStockLicenseSchema))),
    keywords: Schema.optionalKey(Schema.NullOr(Schema.Array(KeywordSchema))),
    largest_downloads: Schema.optionalKey(Schema.NullOr(Schema.Array(DownloadSchema))),
    license_model: Schema.optionalKey(Schema.NullOr(Schema.String)),
    mastered_to: Schema.optionalKey(Schema.NullOr(Schema.String)),
    originally_shot_on: Schema.optionalKey(Schema.NullOr(Schema.String)),
    product_types: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    referral_destinations: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ReferralDestinationSchema)),
    ),
    shot_speed: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'allowed_use',
        'artist',
        'asset_family',
        'caption',
        'clip_length',
        'collection_code',
        'collection_id',
        'collection_name',
        'color_type',
        'copyright',
        'date_created',
        'display_sizes',
        'download_product',
        'era',
        'event_ids',
        'id',
        'istock_licenses',
        'keywords',
        'largest_downloads',
        'license_model',
        'mastered_to',
        'originally_shot_on',
        'product_types',
        'referral_destinations',
        'shot_speed',
        'title',
      ].includes(key),
    ),
  ),
)

export type CreativeVideoSearchItemSchema = Schema.Schema.Type<typeof CreativeVideoSearchItemSchema>

export const CreativeVideoSearchResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    auto_corrections: Schema.optionalKey(AutoCorrectionsSchema),
    facets: Schema.optionalKey(SearchFacetsResponseSchema),
    related_searches: Schema.optionalKey(Schema.NullOr(Schema.Array(RelatedSearchSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    videos: Schema.optionalKey(Schema.NullOr(Schema.Array(CreativeVideoSearchItemSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['auto_corrections', 'facets', 'related_searches', 'result_count', 'videos'].includes(key),
    ),
  ),
)

export type CreativeVideoSearchResultsSchema = Schema.Schema.Type<
  typeof CreativeVideoSearchResultsSchema
>

export const CreativeVideoSortOrderSchema = Schema.Literals([
  'best_match',
  'most_popular',
  'newest',
  'random',
])

export type CreativeVideoSortOrderSchema = Schema.Schema.Type<typeof CreativeVideoSortOrderSchema>

export const CreativeVideosFieldValuesSchema = Schema.Literals([
  'allowed_use',
  'artist',
  'aspect_ratio',
  'asset_family',
  'call_for_image',
  'caption',
  'clip_length',
  'collection_code',
  'collection_id',
  'collection_name',
  'color_type',
  'comp',
  'copyright',
  'date_created',
  'date_submitted',
  'detail_set',
  'display_set',
  'download_product',
  'download_sizes',
  'era',
  'id',
  'istock_collection',
  'keywords',
  'largest_downloads',
  'license_model',
  'mastered_to',
  'object_name',
  'orientation',
  'originally_shot_on',
  'preview',
  'product_types',
  'quality_rank',
  'referral_destinations',
  'shot_speed',
  'summary_set',
  'thumb',
  'title',
])

export type CreativeVideosFieldValuesSchema = Schema.Schema.Type<
  typeof CreativeVideosFieldValuesSchema
>

export const CuratedSetSchema = Schema.StructWithRest(
  Schema.Struct({
    assets: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    date_created: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    date_last_updated: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hero_image_uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
    keywords: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    set_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'assets',
        'date_created',
        'date_last_updated',
        'description',
        'hero_image_uri',
        'keywords',
        'set_id',
        'title',
      ].includes(key),
    ),
  ),
)

export type CuratedSetSchema = Schema.Schema.Type<typeof CuratedSetSchema>

export const CustomerInfoResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    middle_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['first_name', 'last_name', 'middle_name'].includes(key)),
  ),
)

export type CustomerInfoResponseSchema = Schema.Schema.Type<typeof CustomerInfoResponseSchema>

export const DimensionsSchema = Schema.StructWithRest(
  Schema.Struct({
    dpi: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    height: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    width: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['dpi', 'height', 'width'].includes(key)),
  ),
)

export type DimensionsSchema = Schema.Schema.Type<typeof DimensionsSchema>

export const DownloadDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    download_notes: Schema.optionalKey(Schema.NullOr(Schema.String)),
    project_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['download_notes', 'project_code'].includes(key)),
  ),
)

export type DownloadDetailsSchema = Schema.Schema.Type<typeof DownloadDetailsSchema>

export const DownloadFileTypeSchema = Schema.Literals(['eps', 'jpg'])

export type DownloadFileTypeSchema = Schema.Schema.Type<typeof DownloadFileTypeSchema>

export const DownloadRequirementsSchema = Schema.StructWithRest(
  Schema.Struct({
    is_note_required: Schema.optionalKey(Schema.Boolean),
    is_project_code_required: Schema.optionalKey(Schema.Boolean),
    project_codes: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['is_note_required', 'is_project_code_required', 'project_codes'].includes(key),
    ),
  ),
)

export type DownloadRequirementsSchema = Schema.Schema.Type<typeof DownloadRequirementsSchema>

export const EditorialGraphicalStyleSchema = Schema.Literals([
  'photography',
  'illustration',
  'vector',
])

export type EditorialGraphicalStyleSchema = Schema.Schema.Type<typeof EditorialGraphicalStyleSchema>

export const EditorialImageSearchFacetsFieldsSchema = Schema.Literals([
  'artists',
  'events',
  'locations',
  'specific_people',
])

export type EditorialImageSearchFacetsFieldsSchema = Schema.Schema.Type<
  typeof EditorialImageSearchFacetsFieldsSchema
>

export const EditorialSourceSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))

export type EditorialSourceSchema = Schema.Schema.Type<typeof EditorialSourceSchema>

export const ImageSearchItemEditorialSchema = Schema.StructWithRest(
  Schema.Struct({
    allowed_use: Schema.optionalKey(AllowedUseSchema),
    alternative_ids: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
    artist: Schema.optionalKey(Schema.NullOr(Schema.String)),
    asset_family: Schema.optionalKey(Schema.NullOr(Schema.String)),
    call_for_image: Schema.optionalKey(Schema.Boolean),
    caption: Schema.optionalKey(Schema.NullOr(Schema.String)),
    collection_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
    collection_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    collection_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    color_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    copyright: Schema.optionalKey(Schema.NullOr(Schema.String)),
    date_camera_shot: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    date_created: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    display_sizes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ImageSearchItemDisplaySizeSchema)),
    ),
    download_product: Schema.optionalKey(Schema.NullOr(Schema.String)),
    editorial_segments: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    editorial_source: Schema.optionalKey(EditorialSourceSchema),
    event_ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    graphical_style: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    keywords: Schema.optionalKey(Schema.NullOr(Schema.Array(KeywordSchema))),
    largest_downloads: Schema.optionalKey(Schema.NullOr(Schema.Array(DownloadSchema))),
    license_model: Schema.optionalKey(Schema.NullOr(Schema.String)),
    max_dimensions: Schema.optionalKey(MaxDimensionsSchema),
    orientation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    people: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    product_types: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    quality_rank: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    referral_destinations: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ReferralDestinationSchema)),
    ),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri_oembed: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'allowed_use',
        'alternative_ids',
        'artist',
        'asset_family',
        'call_for_image',
        'caption',
        'collection_code',
        'collection_id',
        'collection_name',
        'color_type',
        'copyright',
        'date_camera_shot',
        'date_created',
        'display_sizes',
        'download_product',
        'editorial_segments',
        'editorial_source',
        'event_ids',
        'graphical_style',
        'id',
        'keywords',
        'largest_downloads',
        'license_model',
        'max_dimensions',
        'orientation',
        'people',
        'product_types',
        'quality_rank',
        'referral_destinations',
        'title',
        'uri_oembed',
      ].includes(key),
    ),
  ),
)

export type ImageSearchItemEditorialSchema = Schema.Schema.Type<
  typeof ImageSearchItemEditorialSchema
>

export const EditorialImageSearchResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(ImageSearchItemEditorialSchema))),
    related_searches: Schema.optionalKey(Schema.NullOr(Schema.Array(RelatedSearchSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['images', 'related_searches', 'result_count'].includes(key)),
  ),
)

export type EditorialImageSearchResultsSchema = Schema.Schema.Type<
  typeof EditorialImageSearchResultsSchema
>

export const EditorialImagesFieldValuesSchema = Schema.Literals([
  'allowed_use',
  'alternative_ids',
  'artist',
  'asset_family',
  'call_for_image',
  'caption',
  'collection_code',
  'collection_id',
  'collection_name',
  'color_type',
  'comp',
  'copyright',
  'date_camera_shot',
  'date_created',
  'date_submitted',
  'detail_set',
  'display_set',
  'download_product',
  'download_sizes',
  'editorial_segments',
  'editorial_source',
  'event_ids',
  'graphical_style',
  'id',
  'keywords',
  'largest_downloads',
  'license_model',
  'max_dimensions',
  'orientation',
  'people',
  'preview',
  'product_types',
  'quality_rank',
  'referral_destinations',
  'summary_set',
  'thumb',
  'title',
  'uri_oembed',
])

export type EditorialImagesFieldValuesSchema = Schema.Schema.Type<
  typeof EditorialImagesFieldValuesSchema
>

export const EditorialSegmentContractSchema = Schema.Literals([
  'archival',
  'entertainment',
  'news',
  'publicity',
  'royalty',
  'sport',
])

export type EditorialSegmentContractSchema = Schema.Schema.Type<
  typeof EditorialSegmentContractSchema
>

export const EditorialVideoSearchFacetsFieldsSchema = Schema.Literals([
  'artists',
  'events',
  'locations',
  'specific_people',
])

export type EditorialVideoSearchFacetsFieldsSchema = Schema.Schema.Type<
  typeof EditorialVideoSearchFacetsFieldsSchema
>

export const EditorialVideoSearchItemSchema = Schema.StructWithRest(
  Schema.Struct({
    allowed_use: Schema.optionalKey(AllowedUseSchema),
    artist: Schema.optionalKey(Schema.NullOr(Schema.String)),
    asset_family: Schema.optionalKey(Schema.NullOr(Schema.String)),
    caption: Schema.optionalKey(Schema.NullOr(Schema.String)),
    clip_length: Schema.optionalKey(Schema.NullOr(Schema.String)),
    collection_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
    collection_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    collection_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    color_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    copyright: Schema.optionalKey(Schema.NullOr(Schema.String)),
    date_created: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    display_sizes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(VideoSearchItemDisplaySizeSchema)),
    ),
    download_product: Schema.optionalKey(Schema.NullOr(Schema.String)),
    era: Schema.optionalKey(Schema.NullOr(Schema.String)),
    event_ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    istock_licenses: Schema.optionalKey(Schema.NullOr(Schema.Array(IStockLicenseSchema))),
    keywords: Schema.optionalKey(Schema.NullOr(Schema.Array(KeywordSchema))),
    largest_downloads: Schema.optionalKey(Schema.NullOr(Schema.Array(DownloadSchema))),
    license_model: Schema.optionalKey(Schema.NullOr(Schema.String)),
    mastered_to: Schema.optionalKey(Schema.NullOr(Schema.String)),
    originally_shot_on: Schema.optionalKey(Schema.NullOr(Schema.String)),
    product_types: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    referral_destinations: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ReferralDestinationSchema)),
    ),
    shot_speed: Schema.optionalKey(Schema.NullOr(Schema.String)),
    source: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'allowed_use',
        'artist',
        'asset_family',
        'caption',
        'clip_length',
        'collection_code',
        'collection_id',
        'collection_name',
        'color_type',
        'copyright',
        'date_created',
        'display_sizes',
        'download_product',
        'era',
        'event_ids',
        'id',
        'istock_licenses',
        'keywords',
        'largest_downloads',
        'license_model',
        'mastered_to',
        'originally_shot_on',
        'product_types',
        'referral_destinations',
        'shot_speed',
        'source',
        'title',
      ].includes(key),
    ),
  ),
)

export type EditorialVideoSearchItemSchema = Schema.Schema.Type<
  typeof EditorialVideoSearchItemSchema
>

export const EditorialVideoSearchResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    facets: Schema.optionalKey(SearchFacetsResponseSchema),
    related_searches: Schema.optionalKey(Schema.NullOr(Schema.Array(RelatedSearchSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    videos: Schema.optionalKey(Schema.NullOr(Schema.Array(EditorialVideoSearchItemSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['facets', 'related_searches', 'result_count', 'videos'].includes(key),
    ),
  ),
)

export type EditorialVideoSearchResultsSchema = Schema.Schema.Type<
  typeof EditorialVideoSearchResultsSchema
>

export const EditorialVideoTypeSchema = Schema.Literals(['raw', 'produced'])

export type EditorialVideoTypeSchema = Schema.Schema.Type<typeof EditorialVideoTypeSchema>

export const EditorialVideosFieldValuesSchema = Schema.Literals([
  'allowed_use',
  'artist',
  'aspect_ratio',
  'asset_family',
  'call_for_image',
  'caption',
  'clip_length',
  'collection_code',
  'collection_id',
  'collection_name',
  'color_type',
  'comp',
  'copyright',
  'date_created',
  'date_submitted',
  'detail_set',
  'display_set',
  'download_product',
  'download_sizes',
  'editorial_segments',
  'era',
  'event_ids',
  'id',
  'istock_collection',
  'keywords',
  'largest_downloads',
  'license_model',
  'mastered_to',
  'object_name',
  'orientation',
  'originally_shot_on',
  'preview',
  'product_types',
  'quality_rank',
  'referral_destinations',
  'shot_speed',
  'source',
  'summary_set',
  'thumb',
  'title',
  'istock_licenses',
])

export type EditorialVideosFieldValuesSchema = Schema.Schema.Type<
  typeof EditorialVideosFieldValuesSchema
>

export const EthnicityFilterTypeSchema = Schema.Literals([
  'black',
  'caucasian',
  'east_asian',
  'hispanic_latino',
  'japanese',
  'middle_eastern',
  'mixed_race_person',
  'multiethnic_group',
  'native_american_first_nations',
  'pacific_islander',
  'south_asian',
  'southeast_asian',
])

export type EthnicityFilterTypeSchema = Schema.Schema.Type<typeof EthnicityFilterTypeSchema>

export const HeroImageDisplaySizeSchema = Schema.StructWithRest(
  Schema.Struct({
    is_watermarked: Schema.optionalKey(Schema.Boolean),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['is_watermarked', 'name', 'uri'].includes(key)),
  ),
)

export type HeroImageDisplaySizeSchema = Schema.Schema.Type<typeof HeroImageDisplaySizeSchema>

export const HeroImageSchema = Schema.StructWithRest(
  Schema.Struct({
    display_sizes: Schema.optionalKey(Schema.NullOr(Schema.Array(HeroImageDisplaySizeSchema))),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['display_sizes', 'id'].includes(key)),
  ),
)

export type HeroImageSchema = Schema.Schema.Type<typeof HeroImageSchema>

export const LocationEventSchema = Schema.StructWithRest(
  Schema.Struct({
    city: Schema.optionalKey(Schema.NullOr(Schema.String)),
    country: Schema.optionalKey(Schema.NullOr(Schema.String)),
    state_province: Schema.optionalKey(Schema.NullOr(Schema.String)),
    venue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['city', 'country', 'state_province', 'venue'].includes(key)),
  ),
)

export type LocationEventSchema = Schema.Schema.Type<typeof LocationEventSchema>

export const EventSchema = Schema.StructWithRest(
  Schema.Struct({
    child_event_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    editorial_segments: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    hero_image: Schema.optionalKey(HeroImageSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    image_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    location: Schema.optionalKey(LocationEventSchema),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    start_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'child_event_count',
        'editorial_segments',
        'hero_image',
        'id',
        'image_count',
        'location',
        'name',
        'start_date',
      ].includes(key),
    ),
  ),
)

export type EventSchema = Schema.Schema.Type<typeof EventSchema>

export const EventDetailFieldValuesSchema = Schema.Literals([
  'id',
  'child_event_count',
  'editorial_segments',
  'hero_image',
  'image_count',
  'location',
  'name',
  'start_date',
  'type',
])

export type EventDetailFieldValuesSchema = Schema.Schema.Type<typeof EventDetailFieldValuesSchema>

export const EventFieldValuesSchema = Schema.Literals([
  'id',
  'child_event_count',
  'editorial_segments',
  'hero_image',
  'image_count',
  'keywords',
  'location',
  'name',
  'start_date',
  'type',
])

export type EventFieldValuesSchema = Schema.Schema.Type<typeof EventFieldValuesSchema>

export const EventSearchSortOrderSchema = Schema.Literals(['newest', 'oldest'])

export type EventSearchSortOrderSchema = Schema.Schema.Type<typeof EventSearchSortOrderSchema>

export const EventsSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    events: Schema.optionalKey(Schema.NullOr(Schema.Array(EventSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['events', 'result_count'].includes(key)),
  ),
)

export type EventsSearchResultSchema = Schema.Schema.Type<typeof EventsSearchResultSchema>

export const UserSchema = Schema.StructWithRest(
  Schema.Struct({
    first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    middle_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    username: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['first_name', 'last_name', 'middle_name', 'username'].includes(key),
    ),
  ),
)

export type UserSchema = Schema.Schema.Type<typeof UserSchema>

export const HistoricalDownloadSchema = Schema.StructWithRest(
  Schema.Struct({
    agreement_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    asset_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    date_downloaded: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dimensions: Schema.optionalKey(DimensionsSchema),
    download_details: Schema.optionalKey(DownloadDetailsSchema),
    download_source: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    product_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    product_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    size_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    thumb_uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
    user: Schema.optionalKey(UserSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'agreement_name',
        'asset_type',
        'date_downloaded',
        'dimensions',
        'download_details',
        'download_source',
        'id',
        'product_id',
        'product_type',
        'size_name',
        'thumb_uri',
        'user',
      ].includes(key),
    ),
  ),
)

export type HistoricalDownloadSchema = Schema.Schema.Type<typeof HistoricalDownloadSchema>

export const GetDownloadsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    downloads: Schema.optionalKey(Schema.NullOr(Schema.Array(HistoricalDownloadSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['downloads', 'result_count'].includes(key)),
  ),
)

export type GetDownloadsResponseSchema = Schema.Schema.Type<typeof GetDownloadsResponseSchema>

export const GetSendEventsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    asset_send_events: Schema.optionalKey(Schema.NullOr(Schema.Array(AssetEventSchema))),
    last_offset: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['asset_send_events', 'last_offset'].includes(key)),
  ),
)

export type GetSendEventsResponseSchema = Schema.Schema.Type<typeof GetSendEventsResponseSchema>

export const GraphicalStyleSchema = Schema.Literals([
  'fine_art',
  'illustration',
  'photography',
  'vector',
])

export type GraphicalStyleSchema = Schema.Schema.Type<typeof GraphicalStyleSchema>

export const GraphicalStylesFilterTypeSchema = Schema.Literals(['include', 'exclude'])

export type GraphicalStylesFilterTypeSchema = Schema.Schema.Type<
  typeof GraphicalStylesFilterTypeSchema
>

export const ImageDetailFieldValuesSchema = Schema.Literals([
  'allowed_use',
  'alternative_ids',
  'artist',
  'artist_title',
  'asset_family',
  'call_for_image',
  'caption',
  'city',
  'collection_code',
  'collection_id',
  'collection_name',
  'color_type',
  'comp',
  'copyright',
  'country',
  'credit_line',
  'date_camera_shot',
  'date_created',
  'date_submitted',
  'detail_set',
  'display_set',
  'download_sizes',
  'download_product',
  'downloads',
  'editorial_segments',
  'editorial_source',
  'entity_details',
  'event_ids',
  'graphical_style',
  'id',
  'istock_collection',
  'istock_licenses',
  'keywords',
  'largest_downloads',
  'license_model',
  'links',
  'max_dimensions',
  'object_name',
  'orientation',
  'people',
  'preview',
  'product_types',
  'quality_rank',
  'referral_destinations',
  'state_province',
  'summary_set',
  'thumb',
  'title',
  'uri_oembed',
])

export type ImageDetailFieldValuesSchema = Schema.Schema.Type<typeof ImageDetailFieldValuesSchema>

export const ImageOrientationRequestSchema = Schema.Literals([
  'horizontal',
  'vertical',
  'square',
  'panoramic_horizontal',
  'panoramic_vertical',
])

export type ImageOrientationRequestSchema = Schema.Schema.Type<typeof ImageOrientationRequestSchema>

export const ImageSearchItemSchema = Schema.StructWithRest(
  Schema.Struct({
    allowed_use: Schema.optionalKey(AllowedUseSchema),
    alternative_ids: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
    artist: Schema.optionalKey(Schema.NullOr(Schema.String)),
    asset_family: Schema.optionalKey(Schema.NullOr(Schema.String)),
    call_for_image: Schema.optionalKey(Schema.Boolean),
    caption: Schema.optionalKey(Schema.NullOr(Schema.String)),
    collection_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
    collection_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    collection_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    color_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    copyright: Schema.optionalKey(Schema.NullOr(Schema.String)),
    date_camera_shot: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    date_created: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    display_sizes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ImageSearchItemDisplaySizeSchema)),
    ),
    download_product: Schema.optionalKey(Schema.NullOr(Schema.String)),
    editorial_segments: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    event_ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    graphical_style: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    istock_licenses: Schema.optionalKey(Schema.NullOr(Schema.Array(IStockLicenseSchema))),
    keywords: Schema.optionalKey(Schema.NullOr(Schema.Array(KeywordSchema))),
    largest_downloads: Schema.optionalKey(Schema.NullOr(Schema.Array(DownloadSchema))),
    license_model: Schema.optionalKey(Schema.NullOr(Schema.String)),
    max_dimensions: Schema.optionalKey(MaxDimensionsSchema),
    orientation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    people: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    product_types: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    quality_rank: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    referral_destinations: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ReferralDestinationSchema)),
    ),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri_oembed: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'allowed_use',
        'alternative_ids',
        'artist',
        'asset_family',
        'call_for_image',
        'caption',
        'collection_code',
        'collection_id',
        'collection_name',
        'color_type',
        'copyright',
        'date_camera_shot',
        'date_created',
        'display_sizes',
        'download_product',
        'editorial_segments',
        'event_ids',
        'graphical_style',
        'id',
        'istock_licenses',
        'keywords',
        'largest_downloads',
        'license_model',
        'max_dimensions',
        'orientation',
        'people',
        'product_types',
        'quality_rank',
        'referral_destinations',
        'title',
        'uri_oembed',
      ].includes(key),
    ),
  ),
)

export type ImageSearchItemSchema = Schema.Schema.Type<typeof ImageSearchItemSchema>

export const ImageSearchItemSearchResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(ImageSearchItemSchema))),
    related_searches: Schema.optionalKey(Schema.NullOr(Schema.Array(RelatedSearchSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['images', 'related_searches', 'result_count'].includes(key)),
  ),
)

export type ImageSearchItemSearchResultsSchema = Schema.Schema.Type<
  typeof ImageSearchItemSearchResultsSchema
>

export const ImageTechniquesFilterTypeSchema = Schema.Literals([
  'realtime',
  'time_lapse',
  'slow_motion',
  'color',
  'black_and_white',
  'animation',
  'selective_focus',
])

export type ImageTechniquesFilterTypeSchema = Schema.Schema.Type<
  typeof ImageTechniquesFilterTypeSchema
>

export const ImagesDetailResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    images: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    images_not_found: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['images', 'images_not_found'].includes(key)),
  ),
)

export type ImagesDetailResultsSchema = Schema.Schema.Type<typeof ImagesDetailResultsSchema>

export const ImagesFieldValuesSchema = Schema.Literals([
  'accessrestriction',
  'allowed_use',
  'alternative_ids',
  'artist',
  'asset_family',
  'call_for_image',
  'caption',
  'collection_code',
  'collection_id',
  'collection_name',
  'color_type',
  'comp',
  'copyright',
  'date_camera_shot',
  'date_created',
  'date_submitted',
  'detail_set',
  'display_set',
  'download_product',
  'download_sizes',
  'editorial_segments',
  'editorial_source',
  'entity_details',
  'event_ids',
  'graphical_style',
  'id',
  'istock_collection',
  'keywords',
  'largest_downloads',
  'license_model',
  'max_dimensions',
  'orientation',
  'people',
  'preview',
  'product_types',
  'quality_rank',
  'referral_destinations',
  'summary_set',
  'thumb',
  'title',
  'uri_oembed',
])

export type ImagesFieldValuesSchema = Schema.Schema.Type<typeof ImagesFieldValuesSchema>

export const LicenseModelImageRequestSchema = Schema.Literals(['rightsmanaged', 'royaltyfree'])

export type LicenseModelImageRequestSchema = Schema.Schema.Type<
  typeof LicenseModelImageRequestSchema
>

export const LicenseModelVideoRequestSchema = Schema.Literals(['rightsready', 'royaltyfree'])

export type LicenseModelVideoRequestSchema = Schema.Schema.Type<
  typeof LicenseModelVideoRequestSchema
>

export const LogLevelSchema = Schema.Literals([
  'Trace',
  'Debug',
  'Information',
  'Warning',
  'Error',
  'Critical',
  'None',
])

export type LogLevelSchema = Schema.Schema.Type<typeof LogLevelSchema>

export const MemcachedLogEntrySchema = Schema.StructWithRest(
  Schema.Struct({
    ExceptionMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    LogLevel: Schema.optionalKey(LogLevelSchema),
    Message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['ExceptionMessage', 'LogLevel', 'Message', 'Time'].includes(key),
    ),
  ),
)

export type MemcachedLogEntrySchema = Schema.Schema.Type<typeof MemcachedLogEntrySchema>

export const NumberOfPeopleFilterTypeSchema = Schema.Literals(['none', 'one', 'two', 'group'])

export type NumberOfPeopleFilterTypeSchema = Schema.Schema.Type<
  typeof NumberOfPeopleFilterTypeSchema
>

export const OrderNotesSchema = Schema.StructWithRest(
  Schema.Struct({
    licensee_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ordered_by: Schema.optionalKey(Schema.NullOr(Schema.String)),
    project_title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    purchase_order_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['licensee_name', 'ordered_by', 'project_title', 'purchase_order_number'].includes(key),
    ),
  ),
)

export type OrderNotesSchema = Schema.Schema.Type<typeof OrderNotesSchema>

export const OrderDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    assets: Schema.optionalKey(Schema.NullOr(Schema.Array(AssetIdFromOrderSchema))),
    end_client: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    invoice_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
    notes: Schema.optionalKey(OrderNotesSchema),
    order_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['assets', 'end_client', 'id', 'invoice_number', 'notes', 'order_date'].includes(key),
    ),
  ),
)

export type OrderDetailSchema = Schema.Schema.Type<typeof OrderDetailSchema>

export const OverageDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    overages_reached: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    remaining: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['count', 'limit', 'overages_reached', 'remaining'].includes(key),
    ),
  ),
)

export type OverageDetailsSchema = Schema.Schema.Type<typeof OverageDetailsSchema>

export const PremiumAccessDownloadDataSchema = Schema.StructWithRest(
  Schema.Struct({
    download_notes: Schema.optionalKey(Schema.NullOr(Schema.String)),
    project_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['download_notes', 'project_code'].includes(key)),
  ),
)

export type PremiumAccessDownloadDataSchema = Schema.Schema.Type<
  typeof PremiumAccessDownloadDataSchema
>

export const PreviousAssetPurchaseSchema = Schema.StructWithRest(
  Schema.Struct({
    asset_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    asset_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    date_purchased: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    download_uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
    file_size_in_bytes: Schema.optionalKey(Schema.NullOr(Schema.String)),
    license_model: Schema.optionalKey(Schema.NullOr(Schema.String)),
    order_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    purchased_by: Schema.optionalKey(Schema.NullOr(Schema.String)),
    size_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    thumb_uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'asset_id',
        'asset_type',
        'date_purchased',
        'download_uri',
        'file_size_in_bytes',
        'license_model',
        'order_id',
        'purchased_by',
        'size_name',
        'thumb_uri',
      ].includes(key),
    ),
  ),
)

export type PreviousAssetPurchaseSchema = Schema.Schema.Type<typeof PreviousAssetPurchaseSchema>

export const PreviousAssetPurchasesSchema = Schema.StructWithRest(
  Schema.Struct({
    previous_purchases: Schema.optionalKey(
      Schema.NullOr(Schema.Array(PreviousAssetPurchaseSchema)),
    ),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['previous_purchases', 'result_count'].includes(key)),
  ),
)

export type PreviousAssetPurchasesSchema = Schema.Schema.Type<typeof PreviousAssetPurchasesSchema>

export const PreviousPurchaseSchema = Schema.StructWithRest(
  Schema.Struct({
    date_purchased: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    image_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    license_model: Schema.optionalKey(Schema.NullOr(Schema.String)),
    order_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    thumb_uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['date_purchased', 'image_id', 'license_model', 'order_id', 'thumb_uri'].includes(key),
    ),
  ),
)

export type PreviousPurchaseSchema = Schema.Schema.Type<typeof PreviousPurchaseSchema>

export const PreviousPurchasesSchema = Schema.StructWithRest(
  Schema.Struct({
    previous_purchases: Schema.optionalKey(Schema.NullOr(Schema.Array(PreviousPurchaseSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['previous_purchases', 'result_count'].includes(key)),
  ),
)

export type PreviousPurchasesSchema = Schema.Schema.Type<typeof PreviousPurchasesSchema>

export const ProductStatusSchema = Schema.Literals(['active', 'inactive'])

export type ProductStatusSchema = Schema.Schema.Type<typeof ProductStatusSchema>

export const ProductTypeResponseSchema = Schema.Literals([
  'easyaccess',
  'editorialsubscription',
  'imagepack',
  'premiumaccess',
  'royaltyfreesubscription',
  'creditpack',
])

export type ProductTypeResponseSchema = Schema.Schema.Type<typeof ProductTypeResponseSchema>

export const ProductSchema = Schema.StructWithRest(
  Schema.Struct({
    agreement_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    application_website: Schema.optionalKey(Schema.NullOr(Schema.String)),
    credits_remaining: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    download_limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    download_limit_duration: Schema.optionalKey(Schema.NullOr(Schema.String)),
    download_limit_reset_utc_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    download_requirements: Schema.optionalKey(DownloadRequirementsSchema),
    downloads_remaining: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    expiration_utc_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    imagepack_resolution: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    overage: Schema.optionalKey(OverageDetailsSchema),
    status: Schema.optionalKey(ProductStatusSchema),
    team_credits: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    type: Schema.optionalKey(ProductTypeResponseSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'agreement_name',
        'application_website',
        'credits_remaining',
        'download_limit',
        'download_limit_duration',
        'download_limit_reset_utc_date',
        'download_requirements',
        'downloads_remaining',
        'expiration_utc_date',
        'id',
        'imagepack_resolution',
        'name',
        'overage',
        'status',
        'team_credits',
        'type',
      ].includes(key),
    ),
  ),
)

export type ProductSchema = Schema.Schema.Type<typeof ProductSchema>

export const ProductFieldValuesSchema = Schema.Literal('download_requirements')

export type ProductFieldValuesSchema = Schema.Schema.Type<typeof ProductFieldValuesSchema>

export const ProductStatusRequestSchema = Schema.Literals(['all', 'active', 'inactive'])

export type ProductStatusRequestSchema = Schema.Schema.Type<typeof ProductStatusRequestSchema>

export const ProductTypeForDownloadsSchema = Schema.Literals([
  'easyaccess',
  'editorialsubscription',
  'imagepack',
  'premiumaccess',
  'royaltyfreesubscription',
  'creditpack',
])

export type ProductTypeForDownloadsSchema = Schema.Schema.Type<typeof ProductTypeForDownloadsSchema>

export const ProductsResultSchema = Schema.StructWithRest(
  Schema.Struct({ products: Schema.optionalKey(Schema.NullOr(Schema.Array(ProductSchema))) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['products'].includes(key))))

export type ProductsResultSchema = Schema.Schema.Type<typeof ProductsResultSchema>

export const ReleaseStatusSchema = Schema.Literals(['release_not_important', 'fully_released'])

export type ReleaseStatusSchema = Schema.Schema.Type<typeof ReleaseStatusSchema>

export const SearchByImageResourceResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    auto_corrections: Schema.optionalKey(AutoCorrectionsSchema),
    facets: Schema.optionalKey(SearchFacetsResponseSchema),
    image_fingerprint: Schema.optionalKey(Schema.NullOr(Schema.String)),
    images: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    related_searches: Schema.optionalKey(
      Schema.NullOr(Schema.Array(RelatedSearchSchema)).annotate({ jsonSchemaDeprecated: true }),
    ),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'auto_corrections',
        'facets',
        'image_fingerprint',
        'images',
        'related_searches',
        'result_count',
      ].includes(key),
    ),
  ),
)

export type SearchByImageResourceResultsSchema = Schema.Schema.Type<
  typeof SearchByImageResourceResultsSchema
>

export const SearchFileTypeSchema = Schema.Literals(['eps', 'jpg'])

export type SearchFileTypeSchema = Schema.Schema.Type<typeof SearchFileTypeSchema>

export const SelfResultSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['email', 'id', 'name'].includes(key)),
  ),
)

export type SelfResultSchema = Schema.Schema.Type<typeof SelfResultSchema>

export const SortOrderSchema = Schema.Literals([
  'best_match',
  'most_popular',
  'newest',
  'oldest',
  'random',
])

export type SortOrderSchema = Schema.Schema.Type<typeof SortOrderSchema>

export const TeeShirtSizeSchema = Schema.Literals([
  'x_small',
  'small',
  'medium',
  'large',
  'x_large',
  'xx_large',
  'vector',
])

export type TeeShirtSizeSchema = Schema.Schema.Type<typeof TeeShirtSizeSchema>

export const TerritoryRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    country_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['country_code', 'description', 'type'].includes(key)),
  ),
)

export type TerritoryRestrictionSchema = Schema.Schema.Type<typeof TerritoryRestrictionSchema>

export const VideoAspectRatioFilterTypeSchema = Schema.Literals([
  '16:9',
  '9:16',
  '3:4',
  '4:3',
  '4:5',
  '2:1',
  '17:9',
  '9:17',
])

export type VideoAspectRatioFilterTypeSchema = Schema.Schema.Type<
  typeof VideoAspectRatioFilterTypeSchema
>

export const VideoDetailFieldValuesSchema = Schema.Literals([
  'id',
  'allowed_use',
  'artist',
  'asset_family',
  'call_for_image',
  'caption',
  'city',
  'clip_length',
  'collection_code',
  'collection_id',
  'collection_name',
  'color_type',
  'comp',
  'copyright',
  'country',
  'date_created',
  'date_submitted',
  'detail_set',
  'display_set',
  'download_sizes',
  'download_product',
  'downloads',
  'editorial_segments',
  'entity_details',
  'era',
  'event_ids',
  'istock_collection',
  'istock_licenses',
  'key_frames',
  'keywords',
  'license_model',
  'mastered_to',
  'object_name',
  'orientation',
  'originally_shot_on',
  'preview',
  'product_types',
  'quality_rank',
  'referral_destinations',
  'shot_speed',
  'source',
  'state_province',
  'summary_set',
  'thumb',
  'title',
])

export type VideoDetailFieldValuesSchema = Schema.Schema.Type<typeof VideoDetailFieldValuesSchema>

export const VideoFormatsRequestSchema = Schema.Literals(['sd', 'hd', '4k', 'hd_web'])

export type VideoFormatsRequestSchema = Schema.Schema.Type<typeof VideoFormatsRequestSchema>

export const VideoFrameRatesSchema = Schema.Literals([
  '23.98',
  '24',
  '25',
  '29.97',
  '30',
  '50',
  '59.94',
  '60',
])

export type VideoFrameRatesSchema = Schema.Schema.Type<typeof VideoFrameRatesSchema>

export const VideoOrientationRequestSchema = Schema.Literals(['horizontal', 'vertical'])

export type VideoOrientationRequestSchema = Schema.Schema.Type<typeof VideoOrientationRequestSchema>

export const ViewpointsFilterTypeSchema = Schema.Literals([
  'lockdown',
  'panning',
  'tracking_shot',
  'aerial_view',
  'high_angle_view',
  'low_angle_view',
  'tilt',
  'point_of_view',
])

export type ViewpointsFilterTypeSchema = Schema.Schema.Type<typeof ViewpointsFilterTypeSchema>

export const AssetUsageSchema = Schema.StructWithRest(
  Schema.Struct({
    asset_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Specifies the Id of the asset that was used.',
      }),
    ),
    quantity: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Specifies the number of times the asset was used.',
      }),
    ),
    usage_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Identifies the date the asset was used, in ISO 8601 format (e.g., YYYY-MM-DD), time is not needed.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['asset_id', 'quantity', 'usage_date'].includes(key)),
    ),
  )
  .annotate({
    description: 'Specifies the id, usage Quantity, and date of when an asset was used.',
  })

export type AssetUsageSchema = Schema.Schema.Type<typeof AssetUsageSchema>

export const ReportUsageBatchRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    asset_usages: Schema.optionalKey(
      Schema.NullOr(Schema.Array(AssetUsageSchema)).annotate({
        description:
          'Identifies the list of asset id, usage count and date of usage combinations to record.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['asset_usages'].includes(key))),
  )
  .annotate({ description: 'Specifies the request information for the Batch Usages endpoint.' })

export type ReportUsageBatchRequestSchema = Schema.Schema.Type<typeof ReportUsageBatchRequestSchema>

export const ReportUsageBatchResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    invalid_assets: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description:
          'Identifies a list of asset ids submitted that did not match known Getty asset ids.',
      }),
    ),
    total_asset_usages_processed: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Specifies the number of asset usage records that were successfully recorded.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['invalid_assets', 'total_asset_usages_processed'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Specifies the response from the Batch Usages endpoint.' })

export type ReportUsageBatchResponseSchema = Schema.Schema.Type<
  typeof ReportUsageBatchResponseSchema
>
