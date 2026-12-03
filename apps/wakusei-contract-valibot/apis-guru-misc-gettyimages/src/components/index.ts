import * as v from 'valibot'

export const ExtendedLicensesSchema = v.picklist([
  'multiseat',
  'unlimited',
  'resale',
  'indemnification',
])

export type ExtendedLicensesSchema = v.InferOutput<typeof ExtendedLicensesSchema>

export const AcquireAssetLicensesRequestSchema = v.strictObject({
  extended_licenses: v.array(ExtendedLicensesSchema),
  use_team_credits: v.optional(v.pipe(v.boolean(), v.description('Defaults to false.'))),
})

export type AcquireAssetLicensesRequestSchema = v.InferOutput<
  typeof AcquireAssetLicensesRequestSchema
>

export const BoardAssetSchema = v.strictObject({ asset_id: v.string() })

export type BoardAssetSchema = v.InferOutput<typeof BoardAssetSchema>

export const AddBoardAssetsResultSchema = v.partial(
  v.strictObject({
    assets_added: v.nullable(v.array(BoardAssetSchema)),
    assets_not_added: v.nullable(v.array(v.string())),
  }),
)

export type AddBoardAssetsResultSchema = v.InferOutput<typeof AddBoardAssetsResultSchema>

export const AffiliateImageUrlsSchema = v.partial(
  v.strictObject({
    large: v.nullable(v.string()),
    large_height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    large_width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    medium: v.nullable(v.string()),
    medium_height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    medium_width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    small: v.nullable(v.string()),
    small_height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    small_width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AffiliateImageUrlsSchema = v.InferOutput<typeof AffiliateImageUrlsSchema>

export const AffiliateImageSchema = v.partial(
  v.strictObject({
    caption: v.nullable(v.string()),
    destination_url: v.nullable(v.string()),
    id: v.nullable(v.string()),
    preview_urls: AffiliateImageUrlsSchema,
    title: v.nullable(v.string()),
  }),
)

export type AffiliateImageSchema = v.InferOutput<typeof AffiliateImageSchema>

export const AutoCorrectionsSchema = v.partial(v.strictObject({ phrase: v.nullable(v.string()) }))

export type AutoCorrectionsSchema = v.InferOutput<typeof AutoCorrectionsSchema>

export const AffiliateImageSearchResponseSchema = v.partial(
  v.strictObject({
    auto_corrections: AutoCorrectionsSchema,
    images: v.nullable(v.array(AffiliateImageSchema)),
  }),
)

export type AffiliateImageSearchResponseSchema = v.InferOutput<
  typeof AffiliateImageSearchResponseSchema
>

export const AffiliateSearchStyleSchema = v.pipe(
  v.picklist(['photography', 'vector']),
  v.description('Specifies the graphical style of images desired.'),
)

export type AffiliateSearchStyleSchema = v.InferOutput<typeof AffiliateSearchStyleSchema>

export const AffiliateVideoUrlsSchema = v.partial(
  v.strictObject({
    large_motion: v.nullable(v.string()),
    large_still: v.nullable(v.string()),
    medium_still: v.nullable(v.string()),
    small_motion: v.nullable(v.string()),
    small_still: v.nullable(v.string()),
  }),
)

export type AffiliateVideoUrlsSchema = v.InferOutput<typeof AffiliateVideoUrlsSchema>

export const AffiliateVideoSchema = v.partial(
  v.strictObject({
    caption: v.nullable(v.string()),
    clip_length: v.nullable(v.string()),
    destination_url: v.nullable(v.string()),
    id: v.nullable(v.string()),
    preview_urls: AffiliateVideoUrlsSchema,
    title: v.nullable(v.string()),
  }),
)

export type AffiliateVideoSchema = v.InferOutput<typeof AffiliateVideoSchema>

export const AffiliateVideoSearchResponseSchema = v.partial(
  v.strictObject({
    auto_corrections: AutoCorrectionsSchema,
    videos: v.nullable(v.array(AffiliateVideoSchema)),
  }),
)

export type AffiliateVideoSearchResponseSchema = v.InferOutput<
  typeof AffiliateVideoSearchResponseSchema
>

export const AgeOfPeopleFilterTypeSchema = v.picklist([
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

export type AgeOfPeopleFilterTypeSchema = v.InferOutput<typeof AgeOfPeopleFilterTypeSchema>

export const AllowedUseSchema = v.partial(
  v.strictObject({
    how_can_i_use_it: v.pipe(
      v.nullable(v.string()),
      v.description('Indicates how the asset can be used'),
    ),
    release_info: v.pipe(v.nullable(v.string()), v.description('Indicates release status')),
    usage_restrictions: v.pipe(
      v.nullable(v.array(v.string())),
      v.description('Indicates asset usage restriction, if any'),
    ),
  }),
)

export type AllowedUseSchema = v.InferOutput<typeof AllowedUseSchema>

export const ArtistSchema = v.partial(v.strictObject({ name: v.nullable(v.string()) }))

export type ArtistSchema = v.InferOutput<typeof ArtistSchema>

export const ArtistsImageSearchFieldValuesSchema = v.picklist([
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

export type ArtistsImageSearchFieldValuesSchema = v.InferOutput<
  typeof ArtistsImageSearchFieldValuesSchema
>

export const ArtistsVideoSearchFieldValuesSchema = v.picklist([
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

export type ArtistsVideoSearchFieldValuesSchema = v.InferOutput<
  typeof ArtistsVideoSearchFieldValuesSchema
>

export const DisplaySizeSchema = v.partial(
  v.strictObject({ name: v.nullable(v.string()), uri: v.nullable(v.string()) }),
)

export type DisplaySizeSchema = v.InferOutput<typeof DisplaySizeSchema>

export const AssetSchema = v.partial(
  v.strictObject({
    asset_type: v.nullable(v.string()),
    date_added: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    display_sizes: v.nullable(v.array(DisplaySizeSchema)),
    id: v.nullable(v.string()),
  }),
)

export type AssetSchema = v.InferOutput<typeof AssetSchema>

export const ChangedAssetDetailSchema = v.partial(
  v.strictObject({
    asset_changed_utc_datetime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Contains the date of the asset change.'),
    ),
    asset_lifecycle: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Contains the type of change this asset change is. (i.e. "New," "Updated" or "Deleted")',
      ),
    ),
    asset_type: v.pipe(
      v.nullable(v.string()),
      v.description('Contains the type of asset this asset change is (i.e. "Image").'),
    ),
    id: v.pipe(v.nullable(v.string()), v.description('Contains the Id for the asset change.')),
    uri: v.pipe(
      v.nullable(v.string()),
      v.description('Contains the asset download URL for assets with an AssetLifecycle of "New."'),
    ),
  }),
)

export type ChangedAssetDetailSchema = v.InferOutput<typeof ChangedAssetDetailSchema>

export const AssetChangesSchema = v.partial(
  v.strictObject({
    change_set_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Contains the identifier for the change-set resource. Passed into ConfirmAssetChanges requests to confirm receipt of the asset changes in the response.',
      ),
    ),
    changed_assets: v.pipe(
      v.nullable(v.array(ChangedAssetDetailSchema)),
      v.description('Contains a list of ChangedAssetList results for the query.'),
    ),
  }),
)

export type AssetChangesSchema = v.InferOutput<typeof AssetChangesSchema>

export const AssetDownloadHistoryResultsSchema = v.partial(
  v.strictObject({ downloads: v.nullable(v.any()), id: v.nullable(v.string()) }),
)

export type AssetDownloadHistoryResultsSchema = v.InferOutput<
  typeof AssetDownloadHistoryResultsSchema
>

export const AssetEventSchema = v.partial(
  v.strictObject({
    asset_id: v.nullable(v.string()),
    email_address: v.nullable(v.string()),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type AssetEventSchema = v.InferOutput<typeof AssetEventSchema>

export const AssetFamilySchema = v.picklist(['NotSet', 'Editorial', 'Creative', 'Both'])

export type AssetFamilySchema = v.InferOutput<typeof AssetFamilySchema>

export const AssetIdFromOrderSchema = v.partial(v.strictObject({ id: v.nullable(v.string()) }))

export type AssetIdFromOrderSchema = v.InferOutput<typeof AssetIdFromOrderSchema>

export const AssetLicenseNameSchema = v.picklist([
  'Standard',
  'Multiseat',
  'Unlimited',
  'Resale',
  'Indemnification',
])

export type AssetLicenseNameSchema = v.InferOutput<typeof AssetLicenseNameSchema>

export const AssetLicensingResponseSchema = v.partial(
  v.strictObject({
    acquired_licenses: v.nullable(v.array(ExtendedLicensesSchema)),
    credits_used: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AssetLicensingResponseSchema = v.InferOutput<typeof AssetLicensingResponseSchema>

export const AssetTypeSchema = v.picklist(['NotSet', 'Image', 'Film', 'Music'])

export type AssetTypeSchema = v.InferOutput<typeof AssetTypeSchema>

export const AssociatedVideoDetailFieldValuesSchema = v.picklist([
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

export type AssociatedVideoDetailFieldValuesSchema = v.InferOutput<
  typeof AssociatedVideoDetailFieldValuesSchema
>

export const BlendedImageSortOrderSchema = v.picklist([
  'best_match',
  'most_popular',
  'newest',
  'random',
])

export type BlendedImageSortOrderSchema = v.InferOutput<typeof BlendedImageSortOrderSchema>

export const VideoSearchItemDisplaySizeSchema = v.partial(
  v.strictObject({
    aspect_ratio: v.nullable(v.string()),
    is_watermarked: v.boolean(),
    name: v.nullable(v.string()),
    uri: v.nullable(v.string()),
  }),
)

export type VideoSearchItemDisplaySizeSchema = v.InferOutput<
  typeof VideoSearchItemDisplaySizeSchema
>

export const IStockLicenseSchema = v.partial(
  v.strictObject({
    credits: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    license_type: AssetLicenseNameSchema,
  }),
)

export type IStockLicenseSchema = v.InferOutput<typeof IStockLicenseSchema>

export const KeywordSchema = v.partial(
  v.strictObject({
    entity_types: v.nullable(v.array(v.string())),
    entity_uris: v.nullable(v.array(v.string())),
    keyword_id: v.nullable(v.string()),
    relevance: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    text: v.nullable(v.string()),
    type: v.nullable(v.string()),
  }),
)

export type KeywordSchema = v.InferOutput<typeof KeywordSchema>

export const DownloadSchema = v.partial(
  v.strictObject({
    agreement_name: v.nullable(v.string()),
    product_id: v.nullable(v.string()),
    product_type: v.nullable(v.string()),
    uri: v.nullable(v.string()),
  }),
)

export type DownloadSchema = v.InferOutput<typeof DownloadSchema>

export const ReferralDestinationSchema = v.partial(
  v.strictObject({ site_name: v.nullable(v.string()), uri: v.nullable(v.string()) }),
)

export type ReferralDestinationSchema = v.InferOutput<typeof ReferralDestinationSchema>

export const BlendedVideoSearchItemSchema = v.partial(
  v.strictObject({
    allowed_use: AllowedUseSchema,
    artist: v.nullable(v.string()),
    asset_family: v.nullable(v.string()),
    caption: v.nullable(v.string()),
    clip_length: v.nullable(v.string()),
    collection_code: v.nullable(v.string()),
    collection_id: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    collection_name: v.nullable(v.string()),
    color_type: v.nullable(v.string()),
    copyright: v.nullable(v.string()),
    date_created: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    display_sizes: v.nullable(v.array(VideoSearchItemDisplaySizeSchema)),
    download_product: v.nullable(v.string()),
    era: v.nullable(v.string()),
    event_ids: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    id: v.nullable(v.string()),
    istock_licenses: v.nullable(v.array(IStockLicenseSchema)),
    keywords: v.nullable(v.array(KeywordSchema)),
    largest_downloads: v.nullable(v.array(DownloadSchema)),
    license_model: v.nullable(v.string()),
    mastered_to: v.nullable(v.string()),
    originally_shot_on: v.nullable(v.string()),
    product_types: v.nullable(v.array(v.string())),
    referral_destinations: v.nullable(v.array(ReferralDestinationSchema)),
    shot_speed: v.nullable(v.string()),
    source: v.nullable(v.string()),
    title: v.nullable(v.string()),
  }),
)

export type BlendedVideoSearchItemSchema = v.InferOutput<typeof BlendedVideoSearchItemSchema>

export const EntertainmentSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
  }),
)

export type EntertainmentSchema = v.InferOutput<typeof EntertainmentSchema>

export const FacetEventSchema = v.partial(
  v.strictObject({
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
  }),
)

export type FacetEventSchema = v.InferOutput<typeof FacetEventSchema>

export const LocationSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
  }),
)

export type LocationSchema = v.InferOutput<typeof LocationSchema>

export const SpecificPeopleSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
  }),
)

export type SpecificPeopleSchema = v.InferOutput<typeof SpecificPeopleSchema>

export const SearchFacetsResponseSchema = v.partial(
  v.strictObject({
    artists: v.nullable(v.array(ArtistSchema)),
    entertainment: v.nullable(v.array(EntertainmentSchema)),
    events: v.nullable(v.array(FacetEventSchema)),
    locations: v.nullable(v.array(LocationSchema)),
    specific_people: v.nullable(v.array(SpecificPeopleSchema)),
  }),
)

export type SearchFacetsResponseSchema = v.InferOutput<typeof SearchFacetsResponseSchema>

export const RelatedSearchSchema = v.partial(
  v.strictObject({ phrase: v.nullable(v.string()), url: v.nullable(v.string()) }),
)

export type RelatedSearchSchema = v.InferOutput<typeof RelatedSearchSchema>

export const BlendedVideoSearchResultsSchema = v.partial(
  v.strictObject({
    facets: SearchFacetsResponseSchema,
    related_searches: v.nullable(v.array(RelatedSearchSchema)),
    result_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    videos: v.nullable(v.array(BlendedVideoSearchItemSchema)),
  }),
)

export type BlendedVideoSearchResultsSchema = v.InferOutput<typeof BlendedVideoSearchResultsSchema>

export const BlendedVideosFieldValuesSchema = v.picklist([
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

export type BlendedVideosFieldValuesSchema = v.InferOutput<typeof BlendedVideosFieldValuesSchema>

export const BoardCommentPermissionsSchema = v.partial(
  v.strictObject({ can_add_comment: v.boolean() }),
)

export type BoardCommentPermissionsSchema = v.InferOutput<typeof BoardCommentPermissionsSchema>

export const BoardCreatedSchema = v.partial(v.strictObject({ id: v.nullable(v.string()) }))

export type BoardCreatedSchema = v.InferOutput<typeof BoardCreatedSchema>

export const LinksSchema = v.partial(
  v.strictObject({ invitation: v.nullable(v.string()), share: v.nullable(v.string()) }),
)

export type LinksSchema = v.InferOutput<typeof LinksSchema>

export const BoardPermissionsSchema = v.partial(
  v.strictObject({
    can_add_assets: v.boolean(),
    can_delete_board: v.boolean(),
    can_invite_to_board: v.boolean(),
    can_remove_assets: v.boolean(),
    can_update_description: v.boolean(),
    can_update_name: v.boolean(),
  }),
)

export type BoardPermissionsSchema = v.InferOutput<typeof BoardPermissionsSchema>

export const BoardDetailSchema = v.partial(
  v.strictObject({
    asset_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    assets: v.nullable(v.array(AssetSchema)),
    comment_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    date_created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    date_last_updated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: v.nullable(v.string()),
    id: v.nullable(v.string()),
    links: LinksSchema,
    name: v.nullable(v.string()),
    permissions: BoardPermissionsSchema,
  }),
)

export type BoardDetailSchema = v.InferOutput<typeof BoardDetailSchema>

export const BoardInfoSchema = v.strictObject({
  description: v.optional(v.nullable(v.string())),
  name: v.string(),
})

export type BoardInfoSchema = v.InferOutput<typeof BoardInfoSchema>

export const BoardListBoardSchema = v.partial(
  v.strictObject({
    asset_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    board_relationship: v.nullable(v.string()),
    date_created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    date_last_updated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: v.nullable(v.string()),
    hero_asset: AssetSchema,
    id: v.nullable(v.string()),
    name: v.nullable(v.string()),
  }),
)

export type BoardListBoardSchema = v.InferOutput<typeof BoardListBoardSchema>

export const BoardListSchema = v.partial(
  v.strictObject({
    board_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    boards: v.nullable(v.array(BoardListBoardSchema)),
  }),
)

export type BoardListSchema = v.InferOutput<typeof BoardListSchema>

export const BoardRelationshipSchema = v.picklist(['owned', 'invited'])

export type BoardRelationshipSchema = v.InferOutput<typeof BoardRelationshipSchema>

export const BoardSortOrderSchema = v.picklist([
  'date_last_updated_descending',
  'date_last_updated_ascending',
  'name_ascending',
  'name_decending',
])

export type BoardSortOrderSchema = v.InferOutput<typeof BoardSortOrderSchema>

export const ChannelSchema = v.partial(
  v.strictObject({
    AssetChangeType: v.nullable(v.string()),
    AssetFamily: AssetFamilySchema,
    AssetType: AssetTypeSchema,
    ChannelId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    CreateDateUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Metadata: v.nullable(v.string()),
    NotificationCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    OldestChangeNotificationDateUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type ChannelSchema = v.InferOutput<typeof ChannelSchema>

export const CollaboratorSchema = v.partial(
  v.strictObject({ first_name: v.nullable(v.string()), last_name: v.nullable(v.string()) }),
)

export type CollaboratorSchema = v.InferOutput<typeof CollaboratorSchema>

export const CollectionSchema = v.partial(
  v.strictObject({
    asset_family: v.nullable(v.string()),
    code: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    license_model: v.nullable(v.string()),
    name: v.nullable(v.string()),
    product_types: v.nullable(v.array(v.string())),
  }),
)

export type CollectionSchema = v.InferOutput<typeof CollectionSchema>

export const CollectionsFilterTypeSchema = v.picklist(['include', 'exclude'])

export type CollectionsFilterTypeSchema = v.InferOutput<typeof CollectionsFilterTypeSchema>

export const CollectionsListSchema = v.partial(
  v.strictObject({ collections: v.nullable(v.array(CollectionSchema)) }),
)

export type CollectionsListSchema = v.InferOutput<typeof CollectionsListSchema>

export const CommentPermissionsSchema = v.partial(
  v.strictObject({ can_delete_comment: v.boolean() }),
)

export type CommentPermissionsSchema = v.InferOutput<typeof CommentPermissionsSchema>

export const CommentSchema = v.partial(
  v.strictObject({
    created_by: CollaboratorSchema,
    date_created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.nullable(v.string()),
    permissions: CommentPermissionsSchema,
    text: v.nullable(v.string()),
  }),
)

export type CommentSchema = v.InferOutput<typeof CommentSchema>

export const CommentCreatedSchema = v.partial(v.strictObject({ id: v.nullable(v.string()) }))

export type CommentCreatedSchema = v.InferOutput<typeof CommentCreatedSchema>

export const CommentRequestSchema = v.partial(v.strictObject({ text: v.nullable(v.string()) }))

export type CommentRequestSchema = v.InferOutput<typeof CommentRequestSchema>

export const CommentsListSchema = v.partial(
  v.strictObject({
    comments: v.nullable(v.array(CommentSchema)),
    permissions: BoardCommentPermissionsSchema,
  }),
)

export type CommentsListSchema = v.InferOutput<typeof CommentsListSchema>

export const CompositionsFilterTypeSchema = v.picklist([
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

export type CompositionsFilterTypeSchema = v.InferOutput<typeof CompositionsFilterTypeSchema>

export const ContributorSchema = v.pipe(
  v.partial(
    v.strictObject({
      display_name: v.pipe(v.nullable(v.string()), v.description("The contributor's display name")),
      member_name: v.pipe(v.nullable(v.string()), v.description("The contributor's member name")),
    }),
  ),
  v.description('Contributor information for an image or video'),
)

export type ContributorSchema = v.InferOutput<typeof ContributorSchema>

export const CountrySchema = v.partial(
  v.strictObject({
    iso_alpha_2: v.nullable(v.string()),
    iso_alpha_3: v.nullable(v.string()),
    name: v.nullable(v.string()),
  }),
)

export type CountrySchema = v.InferOutput<typeof CountrySchema>

export const CountriesListSchema = v.partial(
  v.strictObject({ countries: v.nullable(v.array(CountrySchema)) }),
)

export type CountriesListSchema = v.InferOutput<typeof CountriesListSchema>

export const CreateImageSearchFacetsFieldsSchema = v.picklist(['artists', 'locations'])

export type CreateImageSearchFacetsFieldsSchema = v.InferOutput<
  typeof CreateImageSearchFacetsFieldsSchema
>

export const CreateVideoSearchFacetsFieldsSchema = v.picklist(['artists', 'locations'])

export type CreateVideoSearchFacetsFieldsSchema = v.InferOutput<
  typeof CreateVideoSearchFacetsFieldsSchema
>

export const ImageSearchItemDisplaySizeSchema = v.partial(
  v.strictObject({
    is_watermarked: v.boolean(),
    name: v.nullable(v.string()),
    uri: v.nullable(v.string()),
  }),
)

export type ImageSearchItemDisplaySizeSchema = v.InferOutput<
  typeof ImageSearchItemDisplaySizeSchema
>

export const MaxDimensionsSchema = v.partial(
  v.strictObject({
    height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type MaxDimensionsSchema = v.InferOutput<typeof MaxDimensionsSchema>

export const ImageSearchItemCreativeSchema = v.partial(
  v.strictObject({
    allowed_use: AllowedUseSchema,
    alternative_ids: v.nullable(v.record(v.string(), v.string())),
    artist: v.nullable(v.string()),
    asset_family: v.nullable(v.string()),
    call_for_image: v.boolean(),
    caption: v.nullable(v.string()),
    collection_code: v.nullable(v.string()),
    collection_id: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    collection_name: v.nullable(v.string()),
    color_type: v.nullable(v.string()),
    copyright: v.nullable(v.string()),
    date_camera_shot: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    date_created: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    display_sizes: v.nullable(v.array(ImageSearchItemDisplaySizeSchema)),
    download_product: v.nullable(v.string()),
    graphical_style: v.nullable(v.string()),
    id: v.nullable(v.string()),
    keywords: v.nullable(v.array(KeywordSchema)),
    largest_downloads: v.nullable(v.array(DownloadSchema)),
    license_model: v.nullable(v.string()),
    max_dimensions: MaxDimensionsSchema,
    orientation: v.nullable(v.string()),
    quality_rank: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    referral_destinations: v.nullable(v.array(ReferralDestinationSchema)),
    title: v.nullable(v.string()),
    uri_oembed: v.nullable(v.string()),
  }),
)

export type ImageSearchItemCreativeSchema = v.InferOutput<typeof ImageSearchItemCreativeSchema>

export const CreativeImageSearchResultsSchema = v.partial(
  v.strictObject({
    auto_corrections: AutoCorrectionsSchema,
    images: v.nullable(v.array(ImageSearchItemCreativeSchema)),
    related_searches: v.nullable(v.array(RelatedSearchSchema)),
    result_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type CreativeImageSearchResultsSchema = v.InferOutput<
  typeof CreativeImageSearchResultsSchema
>

export const CreativeImageSortOrderSchema = v.picklist([
  'best_match',
  'most_popular',
  'newest',
  'random',
])

export type CreativeImageSortOrderSchema = v.InferOutput<typeof CreativeImageSortOrderSchema>

export const CreativeImagesFieldValuesSchema = v.picklist([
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

export type CreativeImagesFieldValuesSchema = v.InferOutput<typeof CreativeImagesFieldValuesSchema>

export const CreativeVideoSearchItemSchema = v.partial(
  v.strictObject({
    allowed_use: AllowedUseSchema,
    artist: v.nullable(v.string()),
    asset_family: v.nullable(v.string()),
    caption: v.nullable(v.string()),
    clip_length: v.nullable(v.string()),
    collection_code: v.nullable(v.string()),
    collection_id: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    collection_name: v.nullable(v.string()),
    color_type: v.nullable(v.string()),
    copyright: v.nullable(v.string()),
    date_created: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    display_sizes: v.nullable(v.array(VideoSearchItemDisplaySizeSchema)),
    download_product: v.nullable(v.string()),
    era: v.nullable(v.string()),
    event_ids: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    id: v.nullable(v.string()),
    istock_licenses: v.nullable(v.array(IStockLicenseSchema)),
    keywords: v.nullable(v.array(KeywordSchema)),
    largest_downloads: v.nullable(v.array(DownloadSchema)),
    license_model: v.nullable(v.string()),
    mastered_to: v.nullable(v.string()),
    originally_shot_on: v.nullable(v.string()),
    product_types: v.nullable(v.array(v.string())),
    referral_destinations: v.nullable(v.array(ReferralDestinationSchema)),
    shot_speed: v.nullable(v.string()),
    title: v.nullable(v.string()),
  }),
)

export type CreativeVideoSearchItemSchema = v.InferOutput<typeof CreativeVideoSearchItemSchema>

export const CreativeVideoSearchResultsSchema = v.partial(
  v.strictObject({
    auto_corrections: AutoCorrectionsSchema,
    facets: SearchFacetsResponseSchema,
    related_searches: v.nullable(v.array(RelatedSearchSchema)),
    result_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    videos: v.nullable(v.array(CreativeVideoSearchItemSchema)),
  }),
)

export type CreativeVideoSearchResultsSchema = v.InferOutput<
  typeof CreativeVideoSearchResultsSchema
>

export const CreativeVideoSortOrderSchema = v.picklist([
  'best_match',
  'most_popular',
  'newest',
  'random',
])

export type CreativeVideoSortOrderSchema = v.InferOutput<typeof CreativeVideoSortOrderSchema>

export const CreativeVideosFieldValuesSchema = v.picklist([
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

export type CreativeVideosFieldValuesSchema = v.InferOutput<typeof CreativeVideosFieldValuesSchema>

export const CuratedSetSchema = v.partial(
  v.strictObject({
    assets: v.nullable(v.array(v.string())),
    date_created: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    date_last_updated: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    description: v.nullable(v.string()),
    hero_image_uri: v.nullable(v.string()),
    keywords: v.nullable(v.array(v.string())),
    set_id: v.nullable(v.string()),
    title: v.nullable(v.string()),
  }),
)

export type CuratedSetSchema = v.InferOutput<typeof CuratedSetSchema>

export const CustomerInfoResponseSchema = v.partial(
  v.strictObject({
    first_name: v.nullable(v.string()),
    last_name: v.nullable(v.string()),
    middle_name: v.nullable(v.string()),
  }),
)

export type CustomerInfoResponseSchema = v.InferOutput<typeof CustomerInfoResponseSchema>

export const DimensionsSchema = v.partial(
  v.strictObject({
    dpi: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    height: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    width: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type DimensionsSchema = v.InferOutput<typeof DimensionsSchema>

export const DownloadDetailsSchema = v.partial(
  v.strictObject({ download_notes: v.nullable(v.string()), project_code: v.nullable(v.string()) }),
)

export type DownloadDetailsSchema = v.InferOutput<typeof DownloadDetailsSchema>

export const DownloadFileTypeSchema = v.picklist(['eps', 'jpg'])

export type DownloadFileTypeSchema = v.InferOutput<typeof DownloadFileTypeSchema>

export const DownloadRequirementsSchema = v.partial(
  v.strictObject({
    is_note_required: v.boolean(),
    is_project_code_required: v.boolean(),
    project_codes: v.nullable(v.array(v.string())),
  }),
)

export type DownloadRequirementsSchema = v.InferOutput<typeof DownloadRequirementsSchema>

export const EditorialGraphicalStyleSchema = v.picklist(['photography', 'illustration', 'vector'])

export type EditorialGraphicalStyleSchema = v.InferOutput<typeof EditorialGraphicalStyleSchema>

export const EditorialImageSearchFacetsFieldsSchema = v.picklist([
  'artists',
  'events',
  'locations',
  'specific_people',
])

export type EditorialImageSearchFacetsFieldsSchema = v.InferOutput<
  typeof EditorialImageSearchFacetsFieldsSchema
>

export const EditorialSourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type EditorialSourceSchema = v.InferOutput<typeof EditorialSourceSchema>

export const ImageSearchItemEditorialSchema = v.partial(
  v.strictObject({
    allowed_use: AllowedUseSchema,
    alternative_ids: v.nullable(v.record(v.string(), v.string())),
    artist: v.nullable(v.string()),
    asset_family: v.nullable(v.string()),
    call_for_image: v.boolean(),
    caption: v.nullable(v.string()),
    collection_code: v.nullable(v.string()),
    collection_id: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    collection_name: v.nullable(v.string()),
    color_type: v.nullable(v.string()),
    copyright: v.nullable(v.string()),
    date_camera_shot: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    date_created: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    display_sizes: v.nullable(v.array(ImageSearchItemDisplaySizeSchema)),
    download_product: v.nullable(v.string()),
    editorial_segments: v.nullable(v.array(v.string())),
    editorial_source: EditorialSourceSchema,
    event_ids: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    graphical_style: v.nullable(v.string()),
    id: v.nullable(v.string()),
    keywords: v.nullable(v.array(KeywordSchema)),
    largest_downloads: v.nullable(v.array(DownloadSchema)),
    license_model: v.nullable(v.string()),
    max_dimensions: MaxDimensionsSchema,
    orientation: v.nullable(v.string()),
    people: v.nullable(v.array(v.string())),
    product_types: v.nullable(v.array(v.string())),
    quality_rank: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    referral_destinations: v.nullable(v.array(ReferralDestinationSchema)),
    title: v.nullable(v.string()),
    uri_oembed: v.nullable(v.string()),
  }),
)

export type ImageSearchItemEditorialSchema = v.InferOutput<typeof ImageSearchItemEditorialSchema>

export const EditorialImageSearchResultsSchema = v.partial(
  v.strictObject({
    images: v.nullable(v.array(ImageSearchItemEditorialSchema)),
    related_searches: v.nullable(v.array(RelatedSearchSchema)),
    result_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type EditorialImageSearchResultsSchema = v.InferOutput<
  typeof EditorialImageSearchResultsSchema
>

export const EditorialImagesFieldValuesSchema = v.picklist([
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

export type EditorialImagesFieldValuesSchema = v.InferOutput<
  typeof EditorialImagesFieldValuesSchema
>

export const EditorialSegmentContractSchema = v.picklist([
  'archival',
  'entertainment',
  'news',
  'publicity',
  'royalty',
  'sport',
])

export type EditorialSegmentContractSchema = v.InferOutput<typeof EditorialSegmentContractSchema>

export const EditorialVideoSearchFacetsFieldsSchema = v.picklist([
  'artists',
  'events',
  'locations',
  'specific_people',
])

export type EditorialVideoSearchFacetsFieldsSchema = v.InferOutput<
  typeof EditorialVideoSearchFacetsFieldsSchema
>

export const EditorialVideoSearchItemSchema = v.partial(
  v.strictObject({
    allowed_use: AllowedUseSchema,
    artist: v.nullable(v.string()),
    asset_family: v.nullable(v.string()),
    caption: v.nullable(v.string()),
    clip_length: v.nullable(v.string()),
    collection_code: v.nullable(v.string()),
    collection_id: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    collection_name: v.nullable(v.string()),
    color_type: v.nullable(v.string()),
    copyright: v.nullable(v.string()),
    date_created: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    display_sizes: v.nullable(v.array(VideoSearchItemDisplaySizeSchema)),
    download_product: v.nullable(v.string()),
    era: v.nullable(v.string()),
    event_ids: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    id: v.nullable(v.string()),
    istock_licenses: v.nullable(v.array(IStockLicenseSchema)),
    keywords: v.nullable(v.array(KeywordSchema)),
    largest_downloads: v.nullable(v.array(DownloadSchema)),
    license_model: v.nullable(v.string()),
    mastered_to: v.nullable(v.string()),
    originally_shot_on: v.nullable(v.string()),
    product_types: v.nullable(v.array(v.string())),
    referral_destinations: v.nullable(v.array(ReferralDestinationSchema)),
    shot_speed: v.nullable(v.string()),
    source: v.nullable(v.string()),
    title: v.nullable(v.string()),
  }),
)

export type EditorialVideoSearchItemSchema = v.InferOutput<typeof EditorialVideoSearchItemSchema>

export const EditorialVideoSearchResultsSchema = v.partial(
  v.strictObject({
    facets: SearchFacetsResponseSchema,
    related_searches: v.nullable(v.array(RelatedSearchSchema)),
    result_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    videos: v.nullable(v.array(EditorialVideoSearchItemSchema)),
  }),
)

export type EditorialVideoSearchResultsSchema = v.InferOutput<
  typeof EditorialVideoSearchResultsSchema
>

export const EditorialVideoTypeSchema = v.picklist(['raw', 'produced'])

export type EditorialVideoTypeSchema = v.InferOutput<typeof EditorialVideoTypeSchema>

export const EditorialVideosFieldValuesSchema = v.picklist([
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

export type EditorialVideosFieldValuesSchema = v.InferOutput<
  typeof EditorialVideosFieldValuesSchema
>

export const EthnicityFilterTypeSchema = v.picklist([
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

export type EthnicityFilterTypeSchema = v.InferOutput<typeof EthnicityFilterTypeSchema>

export const HeroImageDisplaySizeSchema = v.partial(
  v.strictObject({
    is_watermarked: v.boolean(),
    name: v.nullable(v.string()),
    uri: v.nullable(v.string()),
  }),
)

export type HeroImageDisplaySizeSchema = v.InferOutput<typeof HeroImageDisplaySizeSchema>

export const HeroImageSchema = v.partial(
  v.strictObject({
    display_sizes: v.nullable(v.array(HeroImageDisplaySizeSchema)),
    id: v.nullable(v.string()),
  }),
)

export type HeroImageSchema = v.InferOutput<typeof HeroImageSchema>

export const LocationEventSchema = v.partial(
  v.strictObject({
    city: v.nullable(v.string()),
    country: v.nullable(v.string()),
    state_province: v.nullable(v.string()),
    venue: v.nullable(v.string()),
  }),
)

export type LocationEventSchema = v.InferOutput<typeof LocationEventSchema>

export const EventSchema = v.partial(
  v.strictObject({
    child_event_count: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    editorial_segments: v.nullable(v.array(v.string())),
    hero_image: HeroImageSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    image_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    location: LocationEventSchema,
    name: v.nullable(v.string()),
    start_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
)

export type EventSchema = v.InferOutput<typeof EventSchema>

export const EventDetailFieldValuesSchema = v.picklist([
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

export type EventDetailFieldValuesSchema = v.InferOutput<typeof EventDetailFieldValuesSchema>

export const EventFieldValuesSchema = v.picklist([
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

export type EventFieldValuesSchema = v.InferOutput<typeof EventFieldValuesSchema>

export const EventSearchSortOrderSchema = v.picklist(['newest', 'oldest'])

export type EventSearchSortOrderSchema = v.InferOutput<typeof EventSearchSortOrderSchema>

export const EventsSearchResultSchema = v.partial(
  v.strictObject({
    events: v.nullable(v.array(EventSchema)),
    result_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type EventsSearchResultSchema = v.InferOutput<typeof EventsSearchResultSchema>

export const UserSchema = v.partial(
  v.strictObject({
    first_name: v.nullable(v.string()),
    last_name: v.nullable(v.string()),
    middle_name: v.nullable(v.string()),
    username: v.nullable(v.string()),
  }),
)

export type UserSchema = v.InferOutput<typeof UserSchema>

export const HistoricalDownloadSchema = v.partial(
  v.strictObject({
    agreement_name: v.nullable(v.string()),
    asset_type: v.nullable(v.string()),
    date_downloaded: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dimensions: DimensionsSchema,
    download_details: DownloadDetailsSchema,
    download_source: v.nullable(v.string()),
    id: v.nullable(v.string()),
    product_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    product_type: v.nullable(v.string()),
    size_name: v.nullable(v.string()),
    thumb_uri: v.nullable(v.string()),
    user: UserSchema,
  }),
)

export type HistoricalDownloadSchema = v.InferOutput<typeof HistoricalDownloadSchema>

export const GetDownloadsResponseSchema = v.partial(
  v.strictObject({
    downloads: v.nullable(v.array(HistoricalDownloadSchema)),
    result_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type GetDownloadsResponseSchema = v.InferOutput<typeof GetDownloadsResponseSchema>

export const GetSendEventsResponseSchema = v.partial(
  v.strictObject({
    asset_send_events: v.nullable(v.array(AssetEventSchema)),
    last_offset: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
)

export type GetSendEventsResponseSchema = v.InferOutput<typeof GetSendEventsResponseSchema>

export const GraphicalStyleSchema = v.picklist([
  'fine_art',
  'illustration',
  'photography',
  'vector',
])

export type GraphicalStyleSchema = v.InferOutput<typeof GraphicalStyleSchema>

export const GraphicalStylesFilterTypeSchema = v.picklist(['include', 'exclude'])

export type GraphicalStylesFilterTypeSchema = v.InferOutput<typeof GraphicalStylesFilterTypeSchema>

export const ImageDetailFieldValuesSchema = v.picklist([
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

export type ImageDetailFieldValuesSchema = v.InferOutput<typeof ImageDetailFieldValuesSchema>

export const ImageOrientationRequestSchema = v.picklist([
  'horizontal',
  'vertical',
  'square',
  'panoramic_horizontal',
  'panoramic_vertical',
])

export type ImageOrientationRequestSchema = v.InferOutput<typeof ImageOrientationRequestSchema>

export const ImageSearchItemSchema = v.partial(
  v.strictObject({
    allowed_use: AllowedUseSchema,
    alternative_ids: v.nullable(v.record(v.string(), v.string())),
    artist: v.nullable(v.string()),
    asset_family: v.nullable(v.string()),
    call_for_image: v.boolean(),
    caption: v.nullable(v.string()),
    collection_code: v.nullable(v.string()),
    collection_id: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    collection_name: v.nullable(v.string()),
    color_type: v.nullable(v.string()),
    copyright: v.nullable(v.string()),
    date_camera_shot: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    date_created: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    display_sizes: v.nullable(v.array(ImageSearchItemDisplaySizeSchema)),
    download_product: v.nullable(v.string()),
    editorial_segments: v.nullable(v.array(v.string())),
    event_ids: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    graphical_style: v.nullable(v.string()),
    id: v.nullable(v.string()),
    istock_licenses: v.nullable(v.array(IStockLicenseSchema)),
    keywords: v.nullable(v.array(KeywordSchema)),
    largest_downloads: v.nullable(v.array(DownloadSchema)),
    license_model: v.nullable(v.string()),
    max_dimensions: MaxDimensionsSchema,
    orientation: v.nullable(v.string()),
    people: v.nullable(v.array(v.string())),
    product_types: v.nullable(v.array(v.string())),
    quality_rank: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    referral_destinations: v.nullable(v.array(ReferralDestinationSchema)),
    title: v.nullable(v.string()),
    uri_oembed: v.nullable(v.string()),
  }),
)

export type ImageSearchItemSchema = v.InferOutput<typeof ImageSearchItemSchema>

export const ImageSearchItemSearchResultsSchema = v.partial(
  v.strictObject({
    images: v.nullable(v.array(ImageSearchItemSchema)),
    related_searches: v.nullable(v.array(RelatedSearchSchema)),
    result_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ImageSearchItemSearchResultsSchema = v.InferOutput<
  typeof ImageSearchItemSearchResultsSchema
>

export const ImageTechniquesFilterTypeSchema = v.picklist([
  'realtime',
  'time_lapse',
  'slow_motion',
  'color',
  'black_and_white',
  'animation',
  'selective_focus',
])

export type ImageTechniquesFilterTypeSchema = v.InferOutput<typeof ImageTechniquesFilterTypeSchema>

export const ImagesDetailResultsSchema = v.partial(
  v.strictObject({
    images: v.nullable(v.any()),
    images_not_found: v.nullable(v.array(v.string())),
  }),
)

export type ImagesDetailResultsSchema = v.InferOutput<typeof ImagesDetailResultsSchema>

export const ImagesFieldValuesSchema = v.picklist([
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

export type ImagesFieldValuesSchema = v.InferOutput<typeof ImagesFieldValuesSchema>

export const LicenseModelImageRequestSchema = v.picklist(['rightsmanaged', 'royaltyfree'])

export type LicenseModelImageRequestSchema = v.InferOutput<typeof LicenseModelImageRequestSchema>

export const LicenseModelVideoRequestSchema = v.picklist(['rightsready', 'royaltyfree'])

export type LicenseModelVideoRequestSchema = v.InferOutput<typeof LicenseModelVideoRequestSchema>

export const LogLevelSchema = v.picklist([
  'Trace',
  'Debug',
  'Information',
  'Warning',
  'Error',
  'Critical',
  'None',
])

export type LogLevelSchema = v.InferOutput<typeof LogLevelSchema>

export const MemcachedLogEntrySchema = v.partial(
  v.strictObject({
    ExceptionMessage: v.nullable(v.string()),
    LogLevel: LogLevelSchema,
    Message: v.nullable(v.string()),
    Time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type MemcachedLogEntrySchema = v.InferOutput<typeof MemcachedLogEntrySchema>

export const NumberOfPeopleFilterTypeSchema = v.picklist(['none', 'one', 'two', 'group'])

export type NumberOfPeopleFilterTypeSchema = v.InferOutput<typeof NumberOfPeopleFilterTypeSchema>

export const OrderNotesSchema = v.partial(
  v.strictObject({
    licensee_name: v.nullable(v.string()),
    ordered_by: v.nullable(v.string()),
    project_title: v.nullable(v.string()),
    purchase_order_number: v.nullable(v.string()),
  }),
)

export type OrderNotesSchema = v.InferOutput<typeof OrderNotesSchema>

export const OrderDetailSchema = v.partial(
  v.strictObject({
    assets: v.nullable(v.array(AssetIdFromOrderSchema)),
    end_client: v.nullable(v.string()),
    id: v.nullable(v.string()),
    invoice_number: v.nullable(v.string()),
    notes: OrderNotesSchema,
    order_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type OrderDetailSchema = v.InferOutput<typeof OrderDetailSchema>

export const OverageDetailsSchema = v.partial(
  v.strictObject({
    count: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    limit: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    overages_reached: v.nullable(v.boolean()),
    remaining: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type OverageDetailsSchema = v.InferOutput<typeof OverageDetailsSchema>

export const PremiumAccessDownloadDataSchema = v.partial(
  v.strictObject({ download_notes: v.nullable(v.string()), project_code: v.nullable(v.string()) }),
)

export type PremiumAccessDownloadDataSchema = v.InferOutput<typeof PremiumAccessDownloadDataSchema>

export const PreviousAssetPurchaseSchema = v.partial(
  v.strictObject({
    asset_id: v.nullable(v.string()),
    asset_type: v.nullable(v.string()),
    date_purchased: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    download_uri: v.nullable(v.string()),
    file_size_in_bytes: v.nullable(v.string()),
    license_model: v.nullable(v.string()),
    order_id: v.nullable(v.string()),
    purchased_by: v.nullable(v.string()),
    size_name: v.nullable(v.string()),
    thumb_uri: v.nullable(v.string()),
  }),
)

export type PreviousAssetPurchaseSchema = v.InferOutput<typeof PreviousAssetPurchaseSchema>

export const PreviousAssetPurchasesSchema = v.partial(
  v.strictObject({
    previous_purchases: v.nullable(v.array(PreviousAssetPurchaseSchema)),
    result_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PreviousAssetPurchasesSchema = v.InferOutput<typeof PreviousAssetPurchasesSchema>

export const PreviousPurchaseSchema = v.partial(
  v.strictObject({
    date_purchased: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    image_id: v.nullable(v.string()),
    license_model: v.nullable(v.string()),
    order_id: v.nullable(v.string()),
    thumb_uri: v.nullable(v.string()),
  }),
)

export type PreviousPurchaseSchema = v.InferOutput<typeof PreviousPurchaseSchema>

export const PreviousPurchasesSchema = v.partial(
  v.strictObject({
    previous_purchases: v.nullable(v.array(PreviousPurchaseSchema)),
    result_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PreviousPurchasesSchema = v.InferOutput<typeof PreviousPurchasesSchema>

export const ProductStatusSchema = v.picklist(['active', 'inactive'])

export type ProductStatusSchema = v.InferOutput<typeof ProductStatusSchema>

export const ProductTypeResponseSchema = v.picklist([
  'easyaccess',
  'editorialsubscription',
  'imagepack',
  'premiumaccess',
  'royaltyfreesubscription',
  'creditpack',
])

export type ProductTypeResponseSchema = v.InferOutput<typeof ProductTypeResponseSchema>

export const ProductSchema = v.partial(
  v.strictObject({
    agreement_name: v.nullable(v.string()),
    application_website: v.nullable(v.string()),
    credits_remaining: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    download_limit: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    download_limit_duration: v.nullable(v.string()),
    download_limit_reset_utc_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    download_requirements: DownloadRequirementsSchema,
    downloads_remaining: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    expiration_utc_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    imagepack_resolution: v.nullable(v.string()),
    name: v.nullable(v.string()),
    overage: OverageDetailsSchema,
    status: ProductStatusSchema,
    team_credits: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    type: ProductTypeResponseSchema,
  }),
)

export type ProductSchema = v.InferOutput<typeof ProductSchema>

export const ProductFieldValuesSchema = v.literal('download_requirements')

export type ProductFieldValuesSchema = v.InferOutput<typeof ProductFieldValuesSchema>

export const ProductStatusRequestSchema = v.picklist(['all', 'active', 'inactive'])

export type ProductStatusRequestSchema = v.InferOutput<typeof ProductStatusRequestSchema>

export const ProductTypeForDownloadsSchema = v.picklist([
  'easyaccess',
  'editorialsubscription',
  'imagepack',
  'premiumaccess',
  'royaltyfreesubscription',
  'creditpack',
])

export type ProductTypeForDownloadsSchema = v.InferOutput<typeof ProductTypeForDownloadsSchema>

export const ProductsResultSchema = v.partial(
  v.strictObject({ products: v.nullable(v.array(ProductSchema)) }),
)

export type ProductsResultSchema = v.InferOutput<typeof ProductsResultSchema>

export const ReleaseStatusSchema = v.picklist(['release_not_important', 'fully_released'])

export type ReleaseStatusSchema = v.InferOutput<typeof ReleaseStatusSchema>

export const SearchByImageResourceResultsSchema = v.partial(
  v.strictObject({
    auto_corrections: AutoCorrectionsSchema,
    facets: SearchFacetsResponseSchema,
    image_fingerprint: v.nullable(v.string()),
    images: v.nullable(v.any()),
    related_searches: v.pipe(
      v.nullable(v.array(RelatedSearchSchema)),
      v.metadata({ deprecated: true }),
    ),
    result_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SearchByImageResourceResultsSchema = v.InferOutput<
  typeof SearchByImageResourceResultsSchema
>

export const SearchFileTypeSchema = v.picklist(['eps', 'jpg'])

export type SearchFileTypeSchema = v.InferOutput<typeof SearchFileTypeSchema>

export const SelfResultSchema = v.partial(
  v.strictObject({
    email: v.nullable(v.string()),
    id: v.nullable(v.string()),
    name: v.nullable(v.string()),
  }),
)

export type SelfResultSchema = v.InferOutput<typeof SelfResultSchema>

export const SortOrderSchema = v.picklist([
  'best_match',
  'most_popular',
  'newest',
  'oldest',
  'random',
])

export type SortOrderSchema = v.InferOutput<typeof SortOrderSchema>

export const TeeShirtSizeSchema = v.picklist([
  'x_small',
  'small',
  'medium',
  'large',
  'x_large',
  'xx_large',
  'vector',
])

export type TeeShirtSizeSchema = v.InferOutput<typeof TeeShirtSizeSchema>

export const TerritoryRestrictionSchema = v.partial(
  v.strictObject({
    country_code: v.nullable(v.string()),
    description: v.nullable(v.string()),
    type: v.nullable(v.string()),
  }),
)

export type TerritoryRestrictionSchema = v.InferOutput<typeof TerritoryRestrictionSchema>

export const VideoAspectRatioFilterTypeSchema = v.picklist([
  '16:9',
  '9:16',
  '3:4',
  '4:3',
  '4:5',
  '2:1',
  '17:9',
  '9:17',
])

export type VideoAspectRatioFilterTypeSchema = v.InferOutput<
  typeof VideoAspectRatioFilterTypeSchema
>

export const VideoDetailFieldValuesSchema = v.picklist([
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

export type VideoDetailFieldValuesSchema = v.InferOutput<typeof VideoDetailFieldValuesSchema>

export const VideoFormatsRequestSchema = v.picklist(['sd', 'hd', '4k', 'hd_web'])

export type VideoFormatsRequestSchema = v.InferOutput<typeof VideoFormatsRequestSchema>

export const VideoFrameRatesSchema = v.picklist([
  '23.98',
  '24',
  '25',
  '29.97',
  '30',
  '50',
  '59.94',
  '60',
])

export type VideoFrameRatesSchema = v.InferOutput<typeof VideoFrameRatesSchema>

export const VideoOrientationRequestSchema = v.picklist(['horizontal', 'vertical'])

export type VideoOrientationRequestSchema = v.InferOutput<typeof VideoOrientationRequestSchema>

export const ViewpointsFilterTypeSchema = v.picklist([
  'lockdown',
  'panning',
  'tracking_shot',
  'aerial_view',
  'high_angle_view',
  'low_angle_view',
  'tilt',
  'point_of_view',
])

export type ViewpointsFilterTypeSchema = v.InferOutput<typeof ViewpointsFilterTypeSchema>

export const AssetUsageSchema = v.pipe(
  v.partial(
    v.strictObject({
      asset_id: v.pipe(
        v.nullable(v.string()),
        v.description('Specifies the Id of the asset that was used.'),
      ),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Specifies the number of times the asset was used.'),
      ),
      usage_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Identifies the date the asset was used, in ISO 8601 format (e.g., YYYY-MM-DD), time is not needed.',
        ),
      ),
    }),
  ),
  v.description('Specifies the id, usage Quantity, and date of when an asset was used.'),
)

export type AssetUsageSchema = v.InferOutput<typeof AssetUsageSchema>

export const ReportUsageBatchRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      asset_usages: v.pipe(
        v.nullable(v.array(AssetUsageSchema)),
        v.description(
          'Identifies the list of asset id, usage count and date of usage combinations to record.',
        ),
      ),
    }),
  ),
  v.description('Specifies the request information for the Batch Usages endpoint.'),
)

export type ReportUsageBatchRequestSchema = v.InferOutput<typeof ReportUsageBatchRequestSchema>

export const ReportUsageBatchResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      invalid_assets: v.pipe(
        v.nullable(v.array(v.string())),
        v.description(
          'Identifies a list of asset ids submitted that did not match known Getty asset ids.',
        ),
      ),
      total_asset_usages_processed: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description(
          'Specifies the number of asset usage records that were successfully recorded.',
        ),
      ),
    }),
  ),
  v.description('Specifies the response from the Batch Usages endpoint.'),
)

export type ReportUsageBatchResponseSchema = v.InferOutput<typeof ReportUsageBatchResponseSchema>
