import { type } from 'arktype'

export const ExtendedLicensesSchema = type(
  "'multiseat' | 'unlimited' | 'resale' | 'indemnification'",
)

export type ExtendedLicensesSchema = typeof ExtendedLicensesSchema.infer

export const AcquireAssetLicensesRequestSchema = type({
  extended_licenses: type(ExtendedLicensesSchema).array(),
  'use_team_credits?': type('boolean').describe('Defaults to false.'),
  '+': 'reject',
})

export type AcquireAssetLicensesRequestSchema = typeof AcquireAssetLicensesRequestSchema.infer

export const BoardAssetSchema = type({ asset_id: 'string', '+': 'reject' })

export type BoardAssetSchema = typeof BoardAssetSchema.infer

export const AddBoardAssetsResultSchema = type({
  'assets_added?': type(type(BoardAssetSchema).array()).or('null'),
  'assets_not_added?': 'string[] | null',
  '+': 'reject',
})

export type AddBoardAssetsResultSchema = typeof AddBoardAssetsResultSchema.infer

export const AffiliateImageUrlsSchema = type({
  'large?': 'string | null',
  'large_height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'large_width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'medium?': 'string | null',
  'medium_height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'medium_width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'small?': 'string | null',
  'small_height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'small_width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type AffiliateImageUrlsSchema = typeof AffiliateImageUrlsSchema.infer

export const AffiliateImageSchema = type({
  'caption?': 'string | null',
  'destination_url?': 'string | null',
  'id?': 'string | null',
  'preview_urls?': AffiliateImageUrlsSchema,
  'title?': 'string | null',
  '+': 'reject',
})

export type AffiliateImageSchema = typeof AffiliateImageSchema.infer

export const AutoCorrectionsSchema = type({ 'phrase?': 'string | null', '+': 'reject' })

export type AutoCorrectionsSchema = typeof AutoCorrectionsSchema.infer

export const AffiliateImageSearchResponseSchema = type({
  'auto_corrections?': AutoCorrectionsSchema,
  'images?': type(type(AffiliateImageSchema).array()).or('null'),
  '+': 'reject',
})

export type AffiliateImageSearchResponseSchema = typeof AffiliateImageSearchResponseSchema.infer

export const AffiliateSearchStyleSchema = type("'photography' | 'vector'").describe(
  'Specifies the graphical style of images desired.',
)

export type AffiliateSearchStyleSchema = typeof AffiliateSearchStyleSchema.infer

export const AffiliateVideoUrlsSchema = type({
  'large_motion?': 'string | null',
  'large_still?': 'string | null',
  'medium_still?': 'string | null',
  'small_motion?': 'string | null',
  'small_still?': 'string | null',
  '+': 'reject',
})

export type AffiliateVideoUrlsSchema = typeof AffiliateVideoUrlsSchema.infer

export const AffiliateVideoSchema = type({
  'caption?': 'string | null',
  'clip_length?': 'string | null',
  'destination_url?': 'string | null',
  'id?': 'string | null',
  'preview_urls?': AffiliateVideoUrlsSchema,
  'title?': 'string | null',
  '+': 'reject',
})

export type AffiliateVideoSchema = typeof AffiliateVideoSchema.infer

export const AffiliateVideoSearchResponseSchema = type({
  'auto_corrections?': AutoCorrectionsSchema,
  'videos?': type(type(AffiliateVideoSchema).array()).or('null'),
  '+': 'reject',
})

export type AffiliateVideoSearchResponseSchema = typeof AffiliateVideoSearchResponseSchema.infer

export const AgeOfPeopleFilterTypeSchema = type.enumerated(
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
)

export type AgeOfPeopleFilterTypeSchema = typeof AgeOfPeopleFilterTypeSchema.infer

export const AllowedUseSchema = type({
  'how_can_i_use_it?': type('string | null').describe('Indicates how the asset can be used'),
  'release_info?': type('string | null').describe('Indicates release status'),
  'usage_restrictions?': type('string[] | null').describe(
    'Indicates asset usage restriction, if any',
  ),
  '+': 'reject',
})

export type AllowedUseSchema = typeof AllowedUseSchema.infer

export const ArtistSchema = type({ 'name?': 'string | null', '+': 'reject' })

export type ArtistSchema = typeof ArtistSchema.infer

export const ArtistsImageSearchFieldValuesSchema = type.enumerated(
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
)

export type ArtistsImageSearchFieldValuesSchema = typeof ArtistsImageSearchFieldValuesSchema.infer

export const ArtistsVideoSearchFieldValuesSchema = type.enumerated(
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
)

export type ArtistsVideoSearchFieldValuesSchema = typeof ArtistsVideoSearchFieldValuesSchema.infer

export const DisplaySizeSchema = type({
  'name?': 'string | null',
  'uri?': 'string | null',
  '+': 'reject',
})

export type DisplaySizeSchema = typeof DisplaySizeSchema.infer

export const AssetSchema = type({
  'asset_type?': 'string | null',
  'date_added?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'display_sizes?': type(type(DisplaySizeSchema).array()).or('null'),
  'id?': 'string | null',
  '+': 'reject',
})

export type AssetSchema = typeof AssetSchema.infer

export const ChangedAssetDetailSchema = type({
  'asset_changed_utc_datetime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Contains the date of the asset change.'),
  'asset_lifecycle?': type('string | null').describe(
    'Contains the type of change this asset change is. (i.e. "New," "Updated" or "Deleted")',
  ),
  'asset_type?': type('string | null').describe(
    'Contains the type of asset this asset change is (i.e. "Image").',
  ),
  'id?': type('string | null').describe('Contains the Id for the asset change.'),
  'uri?': type('string | null').describe(
    'Contains the asset download URL for assets with an AssetLifecycle of "New."',
  ),
  '+': 'reject',
})

export type ChangedAssetDetailSchema = typeof ChangedAssetDetailSchema.infer

export const AssetChangesSchema = type({
  'change_set_id?': type('string | null').describe(
    'Contains the identifier for the change-set resource. Passed into ConfirmAssetChanges requests to confirm receipt of the asset changes in the response.',
  ),
  'changed_assets?': type(type(ChangedAssetDetailSchema).array())
    .or('null')
    .describe('Contains a list of ChangedAssetList results for the query.'),
  '+': 'reject',
})

export type AssetChangesSchema = typeof AssetChangesSchema.infer

export const AssetDownloadHistoryResultsSchema = type({
  'downloads?': 'unknown | null',
  'id?': 'string | null',
  '+': 'reject',
})

export type AssetDownloadHistoryResultsSchema = typeof AssetDownloadHistoryResultsSchema.infer

export const AssetEventSchema = type({
  'asset_id?': 'string | null',
  'email_address?': 'string | null',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type AssetEventSchema = typeof AssetEventSchema.infer

export const AssetFamilySchema = type("'NotSet' | 'Editorial' | 'Creative' | 'Both'")

export type AssetFamilySchema = typeof AssetFamilySchema.infer

export const AssetIdFromOrderSchema = type({ 'id?': 'string | null', '+': 'reject' })

export type AssetIdFromOrderSchema = typeof AssetIdFromOrderSchema.infer

export const AssetLicenseNameSchema = type(
  "'Standard' | 'Multiseat' | 'Unlimited' | 'Resale' | 'Indemnification'",
)

export type AssetLicenseNameSchema = typeof AssetLicenseNameSchema.infer

export const AssetLicensingResponseSchema = type({
  'acquired_licenses?': type(type(ExtendedLicensesSchema).array()).or('null'),
  'credits_used?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type AssetLicensingResponseSchema = typeof AssetLicensingResponseSchema.infer

export const AssetTypeSchema = type("'NotSet' | 'Image' | 'Film' | 'Music'")

export type AssetTypeSchema = typeof AssetTypeSchema.infer

export const AssociatedVideoDetailFieldValuesSchema = type.enumerated(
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
)

export type AssociatedVideoDetailFieldValuesSchema =
  typeof AssociatedVideoDetailFieldValuesSchema.infer

export const BlendedImageSortOrderSchema = type(
  "'best_match' | 'most_popular' | 'newest' | 'random'",
)

export type BlendedImageSortOrderSchema = typeof BlendedImageSortOrderSchema.infer

export const VideoSearchItemDisplaySizeSchema = type({
  'aspect_ratio?': 'string | null',
  'is_watermarked?': 'boolean',
  'name?': 'string | null',
  'uri?': 'string | null',
  '+': 'reject',
})

export type VideoSearchItemDisplaySizeSchema = typeof VideoSearchItemDisplaySizeSchema.infer

export const IStockLicenseSchema = type({
  'credits?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'license_type?': AssetLicenseNameSchema,
  '+': 'reject',
})

export type IStockLicenseSchema = typeof IStockLicenseSchema.infer

export const KeywordSchema = type({
  'entity_types?': 'string[] | null',
  'entity_uris?': 'string[] | null',
  'keyword_id?': 'string | null',
  'relevance?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'text?': 'string | null',
  'type?': 'string | null',
  '+': 'reject',
})

export type KeywordSchema = typeof KeywordSchema.infer

export const DownloadSchema = type({
  'agreement_name?': 'string | null',
  'product_id?': 'string | null',
  'product_type?': 'string | null',
  'uri?': 'string | null',
  '+': 'reject',
})

export type DownloadSchema = typeof DownloadSchema.infer

export const ReferralDestinationSchema = type({
  'site_name?': 'string | null',
  'uri?': 'string | null',
  '+': 'reject',
})

export type ReferralDestinationSchema = typeof ReferralDestinationSchema.infer

export const BlendedVideoSearchItemSchema = type({
  'allowed_use?': AllowedUseSchema,
  'artist?': 'string | null',
  'asset_family?': 'string | null',
  'caption?': 'string | null',
  'clip_length?': 'string | null',
  'collection_code?': 'string | null',
  'collection_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'collection_name?': 'string | null',
  'color_type?': 'string | null',
  'copyright?': 'string | null',
  'date_created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'display_sizes?': type(type(VideoSearchItemDisplaySizeSchema).array()).or('null'),
  'download_product?': 'string | null',
  'era?': 'string | null',
  'event_ids?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'id?': 'string | null',
  'istock_licenses?': type(type(IStockLicenseSchema).array()).or('null'),
  'keywords?': type(type(KeywordSchema).array()).or('null'),
  'largest_downloads?': type(type(DownloadSchema).array()).or('null'),
  'license_model?': 'string | null',
  'mastered_to?': 'string | null',
  'originally_shot_on?': 'string | null',
  'product_types?': 'string[] | null',
  'referral_destinations?': type(type(ReferralDestinationSchema).array()).or('null'),
  'shot_speed?': 'string | null',
  'source?': 'string | null',
  'title?': 'string | null',
  '+': 'reject',
})

export type BlendedVideoSearchItemSchema = typeof BlendedVideoSearchItemSchema.infer

export const EntertainmentSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type EntertainmentSchema = typeof EntertainmentSchema.infer

export const FacetEventSchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type FacetEventSchema = typeof FacetEventSchema.infer

export const LocationSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type LocationSchema = typeof LocationSchema.infer

export const SpecificPeopleSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type SpecificPeopleSchema = typeof SpecificPeopleSchema.infer

export const SearchFacetsResponseSchema = type({
  'artists?': type(type(ArtistSchema).array()).or('null'),
  'entertainment?': type(type(EntertainmentSchema).array()).or('null'),
  'events?': type(type(FacetEventSchema).array()).or('null'),
  'locations?': type(type(LocationSchema).array()).or('null'),
  'specific_people?': type(type(SpecificPeopleSchema).array()).or('null'),
  '+': 'reject',
})

export type SearchFacetsResponseSchema = typeof SearchFacetsResponseSchema.infer

export const RelatedSearchSchema = type({
  'phrase?': 'string | null',
  'url?': 'string | null',
  '+': 'reject',
})

export type RelatedSearchSchema = typeof RelatedSearchSchema.infer

export const BlendedVideoSearchResultsSchema = type({
  'facets?': SearchFacetsResponseSchema,
  'related_searches?': type(type(RelatedSearchSchema).array()).or('null'),
  'result_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'videos?': type(type(BlendedVideoSearchItemSchema).array()).or('null'),
  '+': 'reject',
})

export type BlendedVideoSearchResultsSchema = typeof BlendedVideoSearchResultsSchema.infer

export const BlendedVideosFieldValuesSchema = type.enumerated(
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
)

export type BlendedVideosFieldValuesSchema = typeof BlendedVideosFieldValuesSchema.infer

export const BoardCommentPermissionsSchema = type({ 'can_add_comment?': 'boolean', '+': 'reject' })

export type BoardCommentPermissionsSchema = typeof BoardCommentPermissionsSchema.infer

export const BoardCreatedSchema = type({ 'id?': 'string | null', '+': 'reject' })

export type BoardCreatedSchema = typeof BoardCreatedSchema.infer

export const LinksSchema = type({
  'invitation?': 'string | null',
  'share?': 'string | null',
  '+': 'reject',
})

export type LinksSchema = typeof LinksSchema.infer

export const BoardPermissionsSchema = type({
  'can_add_assets?': 'boolean',
  'can_delete_board?': 'boolean',
  'can_invite_to_board?': 'boolean',
  'can_remove_assets?': 'boolean',
  'can_update_description?': 'boolean',
  'can_update_name?': 'boolean',
  '+': 'reject',
})

export type BoardPermissionsSchema = typeof BoardPermissionsSchema.infer

export const BoardDetailSchema = type({
  'asset_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'assets?': type(type(AssetSchema).array()).or('null'),
  'comment_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'date_created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'date_last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': 'string | null',
  'id?': 'string | null',
  'links?': LinksSchema,
  'name?': 'string | null',
  'permissions?': BoardPermissionsSchema,
  '+': 'reject',
})

export type BoardDetailSchema = typeof BoardDetailSchema.infer

export const BoardInfoSchema = type({
  'description?': 'string | null',
  name: 'string',
  '+': 'reject',
})

export type BoardInfoSchema = typeof BoardInfoSchema.infer

export const BoardListBoardSchema = type({
  'asset_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'board_relationship?': 'string | null',
  'date_created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'date_last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': 'string | null',
  'hero_asset?': AssetSchema,
  'id?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type BoardListBoardSchema = typeof BoardListBoardSchema.infer

export const BoardListSchema = type({
  'board_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'boards?': type(type(BoardListBoardSchema).array()).or('null'),
  '+': 'reject',
})

export type BoardListSchema = typeof BoardListSchema.infer

export const BoardRelationshipSchema = type("'owned' | 'invited'")

export type BoardRelationshipSchema = typeof BoardRelationshipSchema.infer

export const BoardSortOrderSchema = type(
  "'date_last_updated_descending' | 'date_last_updated_ascending' | 'name_ascending' | 'name_decending'",
)

export type BoardSortOrderSchema = typeof BoardSortOrderSchema.infer

export const ChannelSchema = type({
  'AssetChangeType?': 'string | null',
  'AssetFamily?': AssetFamilySchema,
  'AssetType?': AssetTypeSchema,
  'ChannelId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'CreateDateUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Metadata?': 'string | null',
  'NotificationCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'OldestChangeNotificationDateUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type ChannelSchema = typeof ChannelSchema.infer

export const CollaboratorSchema = type({
  'first_name?': 'string | null',
  'last_name?': 'string | null',
  '+': 'reject',
})

export type CollaboratorSchema = typeof CollaboratorSchema.infer

export const CollectionSchema = type({
  'asset_family?': 'string | null',
  'code?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'license_model?': 'string | null',
  'name?': 'string | null',
  'product_types?': 'string[] | null',
  '+': 'reject',
})

export type CollectionSchema = typeof CollectionSchema.infer

export const CollectionsFilterTypeSchema = type("'include' | 'exclude'")

export type CollectionsFilterTypeSchema = typeof CollectionsFilterTypeSchema.infer

export const CollectionsListSchema = type({
  'collections?': type(type(CollectionSchema).array()).or('null'),
  '+': 'reject',
})

export type CollectionsListSchema = typeof CollectionsListSchema.infer

export const CommentPermissionsSchema = type({ 'can_delete_comment?': 'boolean', '+': 'reject' })

export type CommentPermissionsSchema = typeof CommentPermissionsSchema.infer

export const CommentSchema = type({
  'created_by?': CollaboratorSchema,
  'date_created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'string | null',
  'permissions?': CommentPermissionsSchema,
  'text?': 'string | null',
  '+': 'reject',
})

export type CommentSchema = typeof CommentSchema.infer

export const CommentCreatedSchema = type({ 'id?': 'string | null', '+': 'reject' })

export type CommentCreatedSchema = typeof CommentCreatedSchema.infer

export const CommentRequestSchema = type({ 'text?': 'string | null', '+': 'reject' })

export type CommentRequestSchema = typeof CommentRequestSchema.infer

export const CommentsListSchema = type({
  'comments?': type(type(CommentSchema).array()).or('null'),
  'permissions?': BoardCommentPermissionsSchema,
  '+': 'reject',
})

export type CommentsListSchema = typeof CommentsListSchema.infer

export const CompositionsFilterTypeSchema = type(
  "'abstract' | 'candid' | 'close_up' | 'copy_space' | 'cut_out' | 'full_frame' | 'full_length' | 'headshot' | 'looking_at_camera' | 'macro' | 'portrait' | 'sparse' | 'still_life' | 'three_quarter_length' | 'waist_up'",
)

export type CompositionsFilterTypeSchema = typeof CompositionsFilterTypeSchema.infer

export const ContributorSchema = type({
  'display_name?': type('string | null').describe("The contributor's display name"),
  'member_name?': type('string | null').describe("The contributor's member name"),
  '+': 'reject',
}).describe('Contributor information for an image or video')

export type ContributorSchema = typeof ContributorSchema.infer

export const CountrySchema = type({
  'iso_alpha_2?': 'string | null',
  'iso_alpha_3?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type CountrySchema = typeof CountrySchema.infer

export const CountriesListSchema = type({
  'countries?': type(type(CountrySchema).array()).or('null'),
  '+': 'reject',
})

export type CountriesListSchema = typeof CountriesListSchema.infer

export const CreateImageSearchFacetsFieldsSchema = type("'artists' | 'locations'")

export type CreateImageSearchFacetsFieldsSchema = typeof CreateImageSearchFacetsFieldsSchema.infer

export const CreateVideoSearchFacetsFieldsSchema = type("'artists' | 'locations'")

export type CreateVideoSearchFacetsFieldsSchema = typeof CreateVideoSearchFacetsFieldsSchema.infer

export const ImageSearchItemDisplaySizeSchema = type({
  'is_watermarked?': 'boolean',
  'name?': 'string | null',
  'uri?': 'string | null',
  '+': 'reject',
})

export type ImageSearchItemDisplaySizeSchema = typeof ImageSearchItemDisplaySizeSchema.infer

export const MaxDimensionsSchema = type({
  'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type MaxDimensionsSchema = typeof MaxDimensionsSchema.infer

export const ImageSearchItemCreativeSchema = type({
  'allowed_use?': AllowedUseSchema,
  'alternative_ids?': type(type({ '[string]': 'string' })).or('null'),
  'artist?': 'string | null',
  'asset_family?': 'string | null',
  'call_for_image?': 'boolean',
  'caption?': 'string | null',
  'collection_code?': 'string | null',
  'collection_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'collection_name?': 'string | null',
  'color_type?': 'string | null',
  'copyright?': 'string | null',
  'date_camera_shot?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'date_created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'display_sizes?': type(type(ImageSearchItemDisplaySizeSchema).array()).or('null'),
  'download_product?': 'string | null',
  'graphical_style?': 'string | null',
  'id?': 'string | null',
  'keywords?': type(type(KeywordSchema).array()).or('null'),
  'largest_downloads?': type(type(DownloadSchema).array()).or('null'),
  'license_model?': 'string | null',
  'max_dimensions?': MaxDimensionsSchema,
  'orientation?': 'string | null',
  'quality_rank?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'referral_destinations?': type(type(ReferralDestinationSchema).array()).or('null'),
  'title?': 'string | null',
  'uri_oembed?': 'string | null',
  '+': 'reject',
})

export type ImageSearchItemCreativeSchema = typeof ImageSearchItemCreativeSchema.infer

export const CreativeImageSearchResultsSchema = type({
  'auto_corrections?': AutoCorrectionsSchema,
  'images?': type(type(ImageSearchItemCreativeSchema).array()).or('null'),
  'related_searches?': type(type(RelatedSearchSchema).array()).or('null'),
  'result_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type CreativeImageSearchResultsSchema = typeof CreativeImageSearchResultsSchema.infer

export const CreativeImageSortOrderSchema = type(
  "'best_match' | 'most_popular' | 'newest' | 'random'",
)

export type CreativeImageSortOrderSchema = typeof CreativeImageSortOrderSchema.infer

export const CreativeImagesFieldValuesSchema = type.enumerated(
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
)

export type CreativeImagesFieldValuesSchema = typeof CreativeImagesFieldValuesSchema.infer

export const CreativeVideoSearchItemSchema = type({
  'allowed_use?': AllowedUseSchema,
  'artist?': 'string | null',
  'asset_family?': 'string | null',
  'caption?': 'string | null',
  'clip_length?': 'string | null',
  'collection_code?': 'string | null',
  'collection_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'collection_name?': 'string | null',
  'color_type?': 'string | null',
  'copyright?': 'string | null',
  'date_created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'display_sizes?': type(type(VideoSearchItemDisplaySizeSchema).array()).or('null'),
  'download_product?': 'string | null',
  'era?': 'string | null',
  'event_ids?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'id?': 'string | null',
  'istock_licenses?': type(type(IStockLicenseSchema).array()).or('null'),
  'keywords?': type(type(KeywordSchema).array()).or('null'),
  'largest_downloads?': type(type(DownloadSchema).array()).or('null'),
  'license_model?': 'string | null',
  'mastered_to?': 'string | null',
  'originally_shot_on?': 'string | null',
  'product_types?': 'string[] | null',
  'referral_destinations?': type(type(ReferralDestinationSchema).array()).or('null'),
  'shot_speed?': 'string | null',
  'title?': 'string | null',
  '+': 'reject',
})

export type CreativeVideoSearchItemSchema = typeof CreativeVideoSearchItemSchema.infer

export const CreativeVideoSearchResultsSchema = type({
  'auto_corrections?': AutoCorrectionsSchema,
  'facets?': SearchFacetsResponseSchema,
  'related_searches?': type(type(RelatedSearchSchema).array()).or('null'),
  'result_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'videos?': type(type(CreativeVideoSearchItemSchema).array()).or('null'),
  '+': 'reject',
})

export type CreativeVideoSearchResultsSchema = typeof CreativeVideoSearchResultsSchema.infer

export const CreativeVideoSortOrderSchema = type(
  "'best_match' | 'most_popular' | 'newest' | 'random'",
)

export type CreativeVideoSortOrderSchema = typeof CreativeVideoSortOrderSchema.infer

export const CreativeVideosFieldValuesSchema = type.enumerated(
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
)

export type CreativeVideosFieldValuesSchema = typeof CreativeVideosFieldValuesSchema.infer

export const CuratedSetSchema = type({
  'assets?': 'string[] | null',
  'date_created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'date_last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': 'string | null',
  'hero_image_uri?': 'string | null',
  'keywords?': 'string[] | null',
  'set_id?': 'string | null',
  'title?': 'string | null',
  '+': 'reject',
})

export type CuratedSetSchema = typeof CuratedSetSchema.infer

export const CustomerInfoResponseSchema = type({
  'first_name?': 'string | null',
  'last_name?': 'string | null',
  'middle_name?': 'string | null',
  '+': 'reject',
})

export type CustomerInfoResponseSchema = typeof CustomerInfoResponseSchema.infer

export const DimensionsSchema = type({
  'dpi?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type DimensionsSchema = typeof DimensionsSchema.infer

export const DownloadDetailsSchema = type({
  'download_notes?': 'string | null',
  'project_code?': 'string | null',
  '+': 'reject',
})

export type DownloadDetailsSchema = typeof DownloadDetailsSchema.infer

export const DownloadFileTypeSchema = type("'eps' | 'jpg'")

export type DownloadFileTypeSchema = typeof DownloadFileTypeSchema.infer

export const DownloadRequirementsSchema = type({
  'is_note_required?': 'boolean',
  'is_project_code_required?': 'boolean',
  'project_codes?': 'string[] | null',
  '+': 'reject',
})

export type DownloadRequirementsSchema = typeof DownloadRequirementsSchema.infer

export const EditorialGraphicalStyleSchema = type("'photography' | 'illustration' | 'vector'")

export type EditorialGraphicalStyleSchema = typeof EditorialGraphicalStyleSchema.infer

export const EditorialImageSearchFacetsFieldsSchema = type(
  "'artists' | 'events' | 'locations' | 'specific_people'",
)

export type EditorialImageSearchFacetsFieldsSchema =
  typeof EditorialImageSearchFacetsFieldsSchema.infer

export const EditorialSourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type EditorialSourceSchema = typeof EditorialSourceSchema.infer

export const ImageSearchItemEditorialSchema = type({
  'allowed_use?': AllowedUseSchema,
  'alternative_ids?': type(type({ '[string]': 'string' })).or('null'),
  'artist?': 'string | null',
  'asset_family?': 'string | null',
  'call_for_image?': 'boolean',
  'caption?': 'string | null',
  'collection_code?': 'string | null',
  'collection_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'collection_name?': 'string | null',
  'color_type?': 'string | null',
  'copyright?': 'string | null',
  'date_camera_shot?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'date_created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'display_sizes?': type(type(ImageSearchItemDisplaySizeSchema).array()).or('null'),
  'download_product?': 'string | null',
  'editorial_segments?': 'string[] | null',
  'editorial_source?': EditorialSourceSchema,
  'event_ids?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'graphical_style?': 'string | null',
  'id?': 'string | null',
  'keywords?': type(type(KeywordSchema).array()).or('null'),
  'largest_downloads?': type(type(DownloadSchema).array()).or('null'),
  'license_model?': 'string | null',
  'max_dimensions?': MaxDimensionsSchema,
  'orientation?': 'string | null',
  'people?': 'string[] | null',
  'product_types?': 'string[] | null',
  'quality_rank?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'referral_destinations?': type(type(ReferralDestinationSchema).array()).or('null'),
  'title?': 'string | null',
  'uri_oembed?': 'string | null',
  '+': 'reject',
})

export type ImageSearchItemEditorialSchema = typeof ImageSearchItemEditorialSchema.infer

export const EditorialImageSearchResultsSchema = type({
  'images?': type(type(ImageSearchItemEditorialSchema).array()).or('null'),
  'related_searches?': type(type(RelatedSearchSchema).array()).or('null'),
  'result_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type EditorialImageSearchResultsSchema = typeof EditorialImageSearchResultsSchema.infer

export const EditorialImagesFieldValuesSchema = type.enumerated(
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
)

export type EditorialImagesFieldValuesSchema = typeof EditorialImagesFieldValuesSchema.infer

export const EditorialSegmentContractSchema = type(
  "'archival' | 'entertainment' | 'news' | 'publicity' | 'royalty' | 'sport'",
)

export type EditorialSegmentContractSchema = typeof EditorialSegmentContractSchema.infer

export const EditorialVideoSearchFacetsFieldsSchema = type(
  "'artists' | 'events' | 'locations' | 'specific_people'",
)

export type EditorialVideoSearchFacetsFieldsSchema =
  typeof EditorialVideoSearchFacetsFieldsSchema.infer

export const EditorialVideoSearchItemSchema = type({
  'allowed_use?': AllowedUseSchema,
  'artist?': 'string | null',
  'asset_family?': 'string | null',
  'caption?': 'string | null',
  'clip_length?': 'string | null',
  'collection_code?': 'string | null',
  'collection_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'collection_name?': 'string | null',
  'color_type?': 'string | null',
  'copyright?': 'string | null',
  'date_created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'display_sizes?': type(type(VideoSearchItemDisplaySizeSchema).array()).or('null'),
  'download_product?': 'string | null',
  'era?': 'string | null',
  'event_ids?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'id?': 'string | null',
  'istock_licenses?': type(type(IStockLicenseSchema).array()).or('null'),
  'keywords?': type(type(KeywordSchema).array()).or('null'),
  'largest_downloads?': type(type(DownloadSchema).array()).or('null'),
  'license_model?': 'string | null',
  'mastered_to?': 'string | null',
  'originally_shot_on?': 'string | null',
  'product_types?': 'string[] | null',
  'referral_destinations?': type(type(ReferralDestinationSchema).array()).or('null'),
  'shot_speed?': 'string | null',
  'source?': 'string | null',
  'title?': 'string | null',
  '+': 'reject',
})

export type EditorialVideoSearchItemSchema = typeof EditorialVideoSearchItemSchema.infer

export const EditorialVideoSearchResultsSchema = type({
  'facets?': SearchFacetsResponseSchema,
  'related_searches?': type(type(RelatedSearchSchema).array()).or('null'),
  'result_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'videos?': type(type(EditorialVideoSearchItemSchema).array()).or('null'),
  '+': 'reject',
})

export type EditorialVideoSearchResultsSchema = typeof EditorialVideoSearchResultsSchema.infer

export const EditorialVideoTypeSchema = type("'raw' | 'produced'")

export type EditorialVideoTypeSchema = typeof EditorialVideoTypeSchema.infer

export const EditorialVideosFieldValuesSchema = type.enumerated(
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
)

export type EditorialVideosFieldValuesSchema = typeof EditorialVideosFieldValuesSchema.infer

export const EthnicityFilterTypeSchema = type(
  "'black' | 'caucasian' | 'east_asian' | 'hispanic_latino' | 'japanese' | 'middle_eastern' | 'mixed_race_person' | 'multiethnic_group' | 'native_american_first_nations' | 'pacific_islander' | 'south_asian' | 'southeast_asian'",
)

export type EthnicityFilterTypeSchema = typeof EthnicityFilterTypeSchema.infer

export const HeroImageDisplaySizeSchema = type({
  'is_watermarked?': 'boolean',
  'name?': 'string | null',
  'uri?': 'string | null',
  '+': 'reject',
})

export type HeroImageDisplaySizeSchema = typeof HeroImageDisplaySizeSchema.infer

export const HeroImageSchema = type({
  'display_sizes?': type(type(HeroImageDisplaySizeSchema).array()).or('null'),
  'id?': 'string | null',
  '+': 'reject',
})

export type HeroImageSchema = typeof HeroImageSchema.infer

export const LocationEventSchema = type({
  'city?': 'string | null',
  'country?': 'string | null',
  'state_province?': 'string | null',
  'venue?': 'string | null',
  '+': 'reject',
})

export type LocationEventSchema = typeof LocationEventSchema.infer

export const EventSchema = type({
  'child_event_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'editorial_segments?': 'string[] | null',
  'hero_image?': HeroImageSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'image_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'location?': LocationEventSchema,
  'name?': 'string | null',
  'start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type EventSchema = typeof EventSchema.infer

export const EventDetailFieldValuesSchema = type(
  "'id' | 'child_event_count' | 'editorial_segments' | 'hero_image' | 'image_count' | 'location' | 'name' | 'start_date' | 'type'",
)

export type EventDetailFieldValuesSchema = typeof EventDetailFieldValuesSchema.infer

export const EventFieldValuesSchema = type(
  "'id' | 'child_event_count' | 'editorial_segments' | 'hero_image' | 'image_count' | 'keywords' | 'location' | 'name' | 'start_date' | 'type'",
)

export type EventFieldValuesSchema = typeof EventFieldValuesSchema.infer

export const EventSearchSortOrderSchema = type("'newest' | 'oldest'")

export type EventSearchSortOrderSchema = typeof EventSearchSortOrderSchema.infer

export const EventsSearchResultSchema = type({
  'events?': type(type(EventSchema).array()).or('null'),
  'result_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type EventsSearchResultSchema = typeof EventsSearchResultSchema.infer

export const UserSchema = type({
  'first_name?': 'string | null',
  'last_name?': 'string | null',
  'middle_name?': 'string | null',
  'username?': 'string | null',
  '+': 'reject',
})

export type UserSchema = typeof UserSchema.infer

export const HistoricalDownloadSchema = type({
  'agreement_name?': 'string | null',
  'asset_type?': 'string | null',
  'date_downloaded?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dimensions?': DimensionsSchema,
  'download_details?': DownloadDetailsSchema,
  'download_source?': 'string | null',
  'id?': 'string | null',
  'product_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'product_type?': 'string | null',
  'size_name?': 'string | null',
  'thumb_uri?': 'string | null',
  'user?': UserSchema,
  '+': 'reject',
})

export type HistoricalDownloadSchema = typeof HistoricalDownloadSchema.infer

export const GetDownloadsResponseSchema = type({
  'downloads?': type(type(HistoricalDownloadSchema).array()).or('null'),
  'result_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type GetDownloadsResponseSchema = typeof GetDownloadsResponseSchema.infer

export const GetSendEventsResponseSchema = type({
  'asset_send_events?': type(type(AssetEventSchema).array()).or('null'),
  'last_offset?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type GetSendEventsResponseSchema = typeof GetSendEventsResponseSchema.infer

export const GraphicalStyleSchema = type("'fine_art' | 'illustration' | 'photography' | 'vector'")

export type GraphicalStyleSchema = typeof GraphicalStyleSchema.infer

export const GraphicalStylesFilterTypeSchema = type("'include' | 'exclude'")

export type GraphicalStylesFilterTypeSchema = typeof GraphicalStylesFilterTypeSchema.infer

export const ImageDetailFieldValuesSchema = type.enumerated(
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
)

export type ImageDetailFieldValuesSchema = typeof ImageDetailFieldValuesSchema.infer

export const ImageOrientationRequestSchema = type(
  "'horizontal' | 'vertical' | 'square' | 'panoramic_horizontal' | 'panoramic_vertical'",
)

export type ImageOrientationRequestSchema = typeof ImageOrientationRequestSchema.infer

export const ImageSearchItemSchema = type({
  'allowed_use?': AllowedUseSchema,
  'alternative_ids?': type(type({ '[string]': 'string' })).or('null'),
  'artist?': 'string | null',
  'asset_family?': 'string | null',
  'call_for_image?': 'boolean',
  'caption?': 'string | null',
  'collection_code?': 'string | null',
  'collection_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'collection_name?': 'string | null',
  'color_type?': 'string | null',
  'copyright?': 'string | null',
  'date_camera_shot?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'date_created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'display_sizes?': type(type(ImageSearchItemDisplaySizeSchema).array()).or('null'),
  'download_product?': 'string | null',
  'editorial_segments?': 'string[] | null',
  'event_ids?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'graphical_style?': 'string | null',
  'id?': 'string | null',
  'istock_licenses?': type(type(IStockLicenseSchema).array()).or('null'),
  'keywords?': type(type(KeywordSchema).array()).or('null'),
  'largest_downloads?': type(type(DownloadSchema).array()).or('null'),
  'license_model?': 'string | null',
  'max_dimensions?': MaxDimensionsSchema,
  'orientation?': 'string | null',
  'people?': 'string[] | null',
  'product_types?': 'string[] | null',
  'quality_rank?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'referral_destinations?': type(type(ReferralDestinationSchema).array()).or('null'),
  'title?': 'string | null',
  'uri_oembed?': 'string | null',
  '+': 'reject',
})

export type ImageSearchItemSchema = typeof ImageSearchItemSchema.infer

export const ImageSearchItemSearchResultsSchema = type({
  'images?': type(type(ImageSearchItemSchema).array()).or('null'),
  'related_searches?': type(type(RelatedSearchSchema).array()).or('null'),
  'result_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ImageSearchItemSearchResultsSchema = typeof ImageSearchItemSearchResultsSchema.infer

export const ImageTechniquesFilterTypeSchema = type(
  "'realtime' | 'time_lapse' | 'slow_motion' | 'color' | 'black_and_white' | 'animation' | 'selective_focus'",
)

export type ImageTechniquesFilterTypeSchema = typeof ImageTechniquesFilterTypeSchema.infer

export const ImagesDetailResultsSchema = type({
  'images?': 'unknown | null',
  'images_not_found?': 'string[] | null',
  '+': 'reject',
})

export type ImagesDetailResultsSchema = typeof ImagesDetailResultsSchema.infer

export const ImagesFieldValuesSchema = type.enumerated(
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
)

export type ImagesFieldValuesSchema = typeof ImagesFieldValuesSchema.infer

export const LicenseModelImageRequestSchema = type("'rightsmanaged' | 'royaltyfree'")

export type LicenseModelImageRequestSchema = typeof LicenseModelImageRequestSchema.infer

export const LicenseModelVideoRequestSchema = type("'rightsready' | 'royaltyfree'")

export type LicenseModelVideoRequestSchema = typeof LicenseModelVideoRequestSchema.infer

export const LogLevelSchema = type(
  "'Trace' | 'Debug' | 'Information' | 'Warning' | 'Error' | 'Critical' | 'None'",
)

export type LogLevelSchema = typeof LogLevelSchema.infer

export const MemcachedLogEntrySchema = type({
  'ExceptionMessage?': 'string | null',
  'LogLevel?': LogLevelSchema,
  'Message?': 'string | null',
  'Time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type MemcachedLogEntrySchema = typeof MemcachedLogEntrySchema.infer

export const NumberOfPeopleFilterTypeSchema = type("'none' | 'one' | 'two' | 'group'")

export type NumberOfPeopleFilterTypeSchema = typeof NumberOfPeopleFilterTypeSchema.infer

export const OrderNotesSchema = type({
  'licensee_name?': 'string | null',
  'ordered_by?': 'string | null',
  'project_title?': 'string | null',
  'purchase_order_number?': 'string | null',
  '+': 'reject',
})

export type OrderNotesSchema = typeof OrderNotesSchema.infer

export const OrderDetailSchema = type({
  'assets?': type(type(AssetIdFromOrderSchema).array()).or('null'),
  'end_client?': 'string | null',
  'id?': 'string | null',
  'invoice_number?': 'string | null',
  'notes?': OrderNotesSchema,
  'order_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type OrderDetailSchema = typeof OrderDetailSchema.infer

export const OverageDetailsSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'overages_reached?': 'boolean | null',
  'remaining?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type OverageDetailsSchema = typeof OverageDetailsSchema.infer

export const PremiumAccessDownloadDataSchema = type({
  'download_notes?': 'string | null',
  'project_code?': 'string | null',
  '+': 'reject',
})

export type PremiumAccessDownloadDataSchema = typeof PremiumAccessDownloadDataSchema.infer

export const PreviousAssetPurchaseSchema = type({
  'asset_id?': 'string | null',
  'asset_type?': 'string | null',
  'date_purchased?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'download_uri?': 'string | null',
  'file_size_in_bytes?': 'string | null',
  'license_model?': 'string | null',
  'order_id?': 'string | null',
  'purchased_by?': 'string | null',
  'size_name?': 'string | null',
  'thumb_uri?': 'string | null',
  '+': 'reject',
})

export type PreviousAssetPurchaseSchema = typeof PreviousAssetPurchaseSchema.infer

export const PreviousAssetPurchasesSchema = type({
  'previous_purchases?': type(type(PreviousAssetPurchaseSchema).array()).or('null'),
  'result_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type PreviousAssetPurchasesSchema = typeof PreviousAssetPurchasesSchema.infer

export const PreviousPurchaseSchema = type({
  'date_purchased?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'image_id?': 'string | null',
  'license_model?': 'string | null',
  'order_id?': 'string | null',
  'thumb_uri?': 'string | null',
  '+': 'reject',
})

export type PreviousPurchaseSchema = typeof PreviousPurchaseSchema.infer

export const PreviousPurchasesSchema = type({
  'previous_purchases?': type(type(PreviousPurchaseSchema).array()).or('null'),
  'result_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type PreviousPurchasesSchema = typeof PreviousPurchasesSchema.infer

export const ProductStatusSchema = type("'active' | 'inactive'")

export type ProductStatusSchema = typeof ProductStatusSchema.infer

export const ProductTypeResponseSchema = type(
  "'easyaccess' | 'editorialsubscription' | 'imagepack' | 'premiumaccess' | 'royaltyfreesubscription' | 'creditpack'",
)

export type ProductTypeResponseSchema = typeof ProductTypeResponseSchema.infer

export const ProductSchema = type({
  'agreement_name?': 'string | null',
  'application_website?': 'string | null',
  'credits_remaining?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'download_limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'download_limit_duration?': 'string | null',
  'download_limit_reset_utc_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'download_requirements?': DownloadRequirementsSchema,
  'downloads_remaining?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'expiration_utc_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'imagepack_resolution?': 'string | null',
  'name?': 'string | null',
  'overage?': OverageDetailsSchema,
  'status?': ProductStatusSchema,
  'team_credits?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'type?': ProductTypeResponseSchema,
  '+': 'reject',
})

export type ProductSchema = typeof ProductSchema.infer

export const ProductFieldValuesSchema = type("'download_requirements'")

export type ProductFieldValuesSchema = typeof ProductFieldValuesSchema.infer

export const ProductStatusRequestSchema = type("'all' | 'active' | 'inactive'")

export type ProductStatusRequestSchema = typeof ProductStatusRequestSchema.infer

export const ProductTypeForDownloadsSchema = type(
  "'easyaccess' | 'editorialsubscription' | 'imagepack' | 'premiumaccess' | 'royaltyfreesubscription' | 'creditpack'",
)

export type ProductTypeForDownloadsSchema = typeof ProductTypeForDownloadsSchema.infer

export const ProductsResultSchema = type({
  'products?': type(type(ProductSchema).array()).or('null'),
  '+': 'reject',
})

export type ProductsResultSchema = typeof ProductsResultSchema.infer

export const ReleaseStatusSchema = type("'release_not_important' | 'fully_released'")

export type ReleaseStatusSchema = typeof ReleaseStatusSchema.infer

export const SearchByImageResourceResultsSchema = type({
  'auto_corrections?': AutoCorrectionsSchema,
  'facets?': SearchFacetsResponseSchema,
  'image_fingerprint?': 'string | null',
  'images?': 'unknown | null',
  'related_searches?': type(type(RelatedSearchSchema).array()).or('null'),
  'result_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SearchByImageResourceResultsSchema = typeof SearchByImageResourceResultsSchema.infer

export const SearchFileTypeSchema = type("'eps' | 'jpg'")

export type SearchFileTypeSchema = typeof SearchFileTypeSchema.infer

export const SelfResultSchema = type({
  'email?': 'string | null',
  'id?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type SelfResultSchema = typeof SelfResultSchema.infer

export const SortOrderSchema = type(
  "'best_match' | 'most_popular' | 'newest' | 'oldest' | 'random'",
)

export type SortOrderSchema = typeof SortOrderSchema.infer

export const TeeShirtSizeSchema = type(
  "'x_small' | 'small' | 'medium' | 'large' | 'x_large' | 'xx_large' | 'vector'",
)

export type TeeShirtSizeSchema = typeof TeeShirtSizeSchema.infer

export const TerritoryRestrictionSchema = type({
  'country_code?': 'string | null',
  'description?': 'string | null',
  'type?': 'string | null',
  '+': 'reject',
})

export type TerritoryRestrictionSchema = typeof TerritoryRestrictionSchema.infer

export const VideoAspectRatioFilterTypeSchema = type(
  "'16:9' | '9:16' | '3:4' | '4:3' | '4:5' | '2:1' | '17:9' | '9:17'",
)

export type VideoAspectRatioFilterTypeSchema = typeof VideoAspectRatioFilterTypeSchema.infer

export const VideoDetailFieldValuesSchema = type.enumerated(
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
)

export type VideoDetailFieldValuesSchema = typeof VideoDetailFieldValuesSchema.infer

export const VideoFormatsRequestSchema = type("'sd' | 'hd' | '4k' | 'hd_web'")

export type VideoFormatsRequestSchema = typeof VideoFormatsRequestSchema.infer

export const VideoFrameRatesSchema = type(
  "'23.98' | '24' | '25' | '29.97' | '30' | '50' | '59.94' | '60'",
)

export type VideoFrameRatesSchema = typeof VideoFrameRatesSchema.infer

export const VideoOrientationRequestSchema = type("'horizontal' | 'vertical'")

export type VideoOrientationRequestSchema = typeof VideoOrientationRequestSchema.infer

export const ViewpointsFilterTypeSchema = type(
  "'lockdown' | 'panning' | 'tracking_shot' | 'aerial_view' | 'high_angle_view' | 'low_angle_view' | 'tilt' | 'point_of_view'",
)

export type ViewpointsFilterTypeSchema = typeof ViewpointsFilterTypeSchema.infer

export const AssetUsageSchema = type({
  'asset_id?': type('string | null').describe('Specifies the Id of the asset that was used.'),
  'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the number of times the asset was used.',
  ),
  'usage_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Identifies the date the asset was used, in ISO 8601 format (e.g., YYYY-MM-DD), time is not needed.',
  ),
  '+': 'reject',
}).describe('Specifies the id, usage Quantity, and date of when an asset was used.')

export type AssetUsageSchema = typeof AssetUsageSchema.infer

export const ReportUsageBatchRequestSchema = type({
  'asset_usages?': type(type(AssetUsageSchema).array())
    .or('null')
    .describe(
      'Identifies the list of asset id, usage count and date of usage combinations to record.',
    ),
  '+': 'reject',
}).describe('Specifies the request information for the Batch Usages endpoint.')

export type ReportUsageBatchRequestSchema = typeof ReportUsageBatchRequestSchema.infer

export const ReportUsageBatchResponseSchema = type({
  'invalid_assets?': type('string[] | null').describe(
    'Identifies a list of asset ids submitted that did not match known Getty asset ids.',
  ),
  'total_asset_usages_processed?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Specifies the number of asset usage records that were successfully recorded.'),
  '+': 'reject',
}).describe('Specifies the response from the Batch Usages endpoint.')

export type ReportUsageBatchResponseSchema = typeof ReportUsageBatchResponseSchema.infer
