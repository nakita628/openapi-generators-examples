import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccessTokenDetailsSchema,
  AudioDataListSchema,
  AudioRendersListResultsSchema,
  AudioSchema,
  AudioSearchResultsSchema,
  AudioUrlSchema,
  BulkImageSearchRequestSchema,
  BulkImageSearchResultsSchema,
  CatalogCollectionDataListSchema,
  CatalogCollectionItemDataListSchema,
  CatalogCollectionSchema,
  CategoryDataListSchema,
  CollectionCreateRequestSchema,
  CollectionCreateResponseSchema,
  CollectionDataListSchema,
  CollectionItemDataListSchema,
  CollectionItemSchema,
  CollectionSchema,
  ComputerVisionImageCreateResponseSchema,
  ContributorProfileDataListSchema,
  ContributorProfileSchema,
  CookieSchema,
  CreateAudioRendersRequestSchema,
  CreateCatalogCollectionItemSchema,
  CreateCatalogCollectionSchema,
  DescriptorsListResultSchema,
  DownloadHistoryDataListSchema,
  EditorialCategoryResultsSchema,
  EditorialContentDataListSchema,
  EditorialContentSchema,
  EditorialImageCategoryResultsSchema,
  EditorialImageContentDataListSchema,
  EditorialImageLivefeedListSchema,
  EditorialImageLivefeedSchema,
  EditorialLivefeedListSchema,
  EditorialLivefeedSchema,
  EditorialSearchResultsSchema,
  EditorialUpdatedResultsSchema,
  EditorialVideoCategoryResultsSchema,
  EditorialVideoContentSchema,
  EditorialVideoSearchResultsSchema,
  FeaturedCollectionDataListSchema,
  FeaturedCollectionSchema,
  GenreListSchema,
  ImageCreateRequestSchema,
  ImageCreateResponseSchema,
  ImageDataListSchema,
  ImageSchema,
  ImageSearchResultsSchema,
  InstrumentListSchema,
  InstrumentsListResultSchema,
  KeywordDataListSchema,
  LanguageSchema,
  LicenseAudioResultDataListSchema,
  LicenseAudioSchema,
  LicenseEditorialContentRequestSchema,
  LicenseEditorialContentResultsSchema,
  LicenseEditorialVideoContentRequestSchema,
  LicenseImageResultDataListSchema,
  LicenseImageSchema,
  LicenseImageVectorSchema,
  LicenseSFXRequestSchema,
  LicenseSFXResultDataListSchema,
  LicenseVideoResultDataListSchema,
  LicenseVideoSchema,
  MoodListSchema,
  OauthAccessTokenResponseSchema,
  RecommendationDataListSchema,
  RemoveCatalogCollectionItemSchema,
  SFXDataListSchema,
  SFXSchema,
  SFXSearchResultsSchema,
  SearchEntitiesRequestSchema,
  SearchEntitiesResponseSchema,
  SfxUrlSchema,
  SubscriptionDataListSchema,
  SuggestionsSchema,
  TestEchoSchema,
  TestValidateSchema,
  UpdatedMediaDataListSchema,
  UrlSchema,
  UserDetailsSchema,
  VideoCollectionItemDataListSchema,
  VideoDataListSchema,
  VideoSchema,
  VideoSearchResultsSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2AiAudioDescriptors: t.procedure
    .input(
      z.object({
        render_speed_over: z.number().exactOptional(),
        band_id: z.string().exactOptional(),
        band_name: z.string().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(100).default(20).exactOptional(),
        id: z.array(z.string()).max(20).exactOptional(),
        instrument_name: z.string().exactOptional(),
        instrument_id: z.string().exactOptional(),
        tempo: z.number().exactOptional(),
        tempo_to: z.number().exactOptional(),
        tempo_from: z.number().exactOptional(),
        name: z.string().exactOptional(),
        tag: z.string().exactOptional(),
      }),
    )
    .output(DescriptorsListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AiAudioInstruments: t.procedure
    .input(
      z.object({
        id: z.array(z.string()).exactOptional(),
        per_page: z.int().min(1).max(100).default(20).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        name: z.string().exactOptional(),
        tag: z.string().exactOptional(),
      }),
    )
    .output(InstrumentsListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AiAudioRenders: t.procedure
    .input(z.object({ id: z.array(z.string()) }))
    .output(AudioRendersListResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AiAudioRenders: t.procedure
    .input(CreateAudioRendersRequestSchema)
    .output(AudioRendersListResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Audio: t.procedure
    .input(
      z.object({
        id: z
          .array(z.string().regex(/^[1-9]\d*$/))
          .min(1)
          .max(500),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
        search_id: z.string().exactOptional(),
      }),
    )
    .output(AudioDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioCollections: t.procedure
    .input(
      z.object({
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(150).default(100).exactOptional(),
        embed: z.array(z.enum(['share_code', 'share_url'])).exactOptional(),
      }),
    )
    .output(CollectionDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AudioCollections: t.procedure
    .input(CollectionCreateRequestSchema)
    .output(CollectionCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioCollectionsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        embed: z.array(z.enum(['share_code', 'share_url'])).exactOptional(),
        share_code: z.string().exactOptional(),
      }),
    )
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AudioCollectionsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().meta({ description: 'The new name of the collection' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AudioCollectionsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2AudioCollectionsIdItems: t.procedure
    .input(
      z.object({
        id: z.string(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(150).default(100).exactOptional(),
        share_code: z.string().exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('oldest').exactOptional(),
      }),
    )
    .output(CollectionItemDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AudioCollectionsIdItems: t.procedure
    .input(
      z.object({
        id: z.string(),
        items: z.array(CollectionItemSchema).meta({ description: 'List of items' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AudioCollectionsIdItems: t.procedure
    .input(z.object({ id: z.string(), item_id: z.array(z.string()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioGenres: t.procedure
    .input(z.object({ language: z.string().exactOptional() }))
    .output(GenreListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioInstruments: t.procedure
    .input(z.object({ language: z.string().exactOptional() }))
    .output(InstrumentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioLicenses: t.procedure
    .input(
      z.object({
        audio_id: z.string().exactOptional(),
        license: z.string().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(0).max(200).default(20).exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
        username: z.string().exactOptional(),
        start_date: z.iso.datetime({ offset: true }).exactOptional(),
        end_date: z.iso.datetime({ offset: true }).exactOptional(),
        download_availability: z
          .enum(['all', 'downloadable', 'non_downloadable'])
          .default('all')
          .exactOptional(),
        team_history: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(DownloadHistoryDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AudioLicenses: t.procedure
    .input(
      z.object({
        license: z
          .enum([
            'audio_platform',
            'premier_music_basic',
            'premier_music_extended',
            'premier_music_pro',
            'premier_music_comp',
            'asset_all_music',
          ])
          .exactOptional(),
        search_id: z.string().exactOptional(),
        audio: z
          .array(LicenseAudioSchema)
          .max(50)
          .meta({ description: 'List of audio tracks to license' }),
      }),
    )
    .output(LicenseAudioResultDataListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AudioLicensesIdDownloads: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AudioUrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioMoods: t.procedure
    .input(z.object({ language: z.string().exactOptional() }))
    .output(MoodListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioSearch: t.procedure
    .input(
      z.object({
        artists: z.array(z.string()).exactOptional(),
        bpm: z.int().exactOptional(),
        bpm_from: z.int().exactOptional(),
        bpm_to: z.int().exactOptional(),
        duration: z.int().exactOptional(),
        duration_from: z.int().exactOptional(),
        duration_to: z.int().exactOptional(),
        genre: z.array(z.string()).exactOptional(),
        is_instrumental: z.boolean().exactOptional(),
        instruments: z.array(z.string()).exactOptional(),
        moods: z.array(z.string()).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(0).max(500).default(20).exactOptional(),
        query: z.string().exactOptional(),
        sort: z
          .enum(['score', 'ranking_all', 'artist', 'title', 'bpm', 'freshness', 'duration'])
          .exactOptional(),
        sort_order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        vocal_description: z.string().exactOptional(),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
        fields: z.string().exactOptional(),
        library: z.enum(['shutterstock', 'premier']).default('premier').exactOptional(),
        language: z.string().exactOptional(),
      }),
    )
    .output(AudioSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioId: t.procedure
    .input(
      z.object({
        id: z.int(),
        view: z.enum(['minimal', 'full']).default('full').exactOptional(),
        search_id: z.string().exactOptional(),
      }),
    )
    .output(AudioSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BulkSearchImages: t.procedure
    .input(
      z.object({
        added_date: z.iso.date().exactOptional(),
        added_date_start: z.iso.date().exactOptional(),
        aspect_ratio_min: z.number().positive().exactOptional(),
        aspect_ratio_max: z.number().positive().exactOptional(),
        aspect_ratio: z.number().positive().exactOptional(),
        added_date_end: z.iso.date().exactOptional(),
        category: z.string().exactOptional(),
        color: z.string().exactOptional(),
        contributor: z.array(z.string()).exactOptional(),
        contributor_country: z.xor([z.array(z.string()), z.array(z.string())]).exactOptional(),
        fields: z.string().exactOptional(),
        height: z.int().exactOptional(),
        height_from: z.int().exactOptional(),
        height_to: z.int().exactOptional(),
        image_type: z.array(z.enum(['photo', 'illustration', 'vector'])).exactOptional(),
        keyword_safe_search: z.boolean().default(true).exactOptional(),
        language: LanguageSchema.exactOptional(),
        license: z
          .array(z.enum(['commercial', 'editorial', 'enhanced']).default('commercial'))
          .exactOptional(),
        model: z.array(z.string()).exactOptional(),
        orientation: z.enum(['horizontal', 'vertical']).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(0).max(20).default(20).exactOptional(),
        people_model_released: z.boolean().exactOptional(),
        people_age: z
          .enum(['infants', 'children', 'teenagers', '20s', '30s', '40s', '50s', '60s', 'older'])
          .exactOptional(),
        people_ethnicity: z
          .array(
            z.enum([
              'african',
              'african_american',
              'black',
              'brazilian',
              'chinese',
              'caucasian',
              'east_asian',
              'hispanic',
              'japanese',
              'middle_eastern',
              'native_american',
              'pacific_islander',
              'south_asian',
              'southeast_asian',
              'other',
              'NOT african',
              'NOT african_american',
              'NOT black',
              'NOT brazilian',
              'NOT chinese',
              'NOT caucasian',
              'NOT east_asian',
              'NOT hispanic',
              'NOT japanese',
              'NOT middle_eastern',
              'NOT native_american',
              'NOT pacific_islander',
              'NOT south_asian',
              'NOT southeast_asian',
              'NOT other',
            ]),
          )
          .exactOptional(),
        people_gender: z.enum(['male', 'female', 'both']).exactOptional(),
        people_number: z.int().min(0).max(4).exactOptional(),
        region: z.union([z.string(), z.ipv4()]).exactOptional(),
        safe: z.boolean().default(true).exactOptional(),
        sort: z
          .enum(['newest', 'popular', 'relevance', 'random'])
          .default('popular')
          .exactOptional(),
        spellcheck_query: z.boolean().default(true).exactOptional(),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
        width: z.int().exactOptional(),
        width_from: z.int().exactOptional(),
        width_to: z.int().exactOptional(),
        body: BulkImageSearchRequestSchema,
      }),
    )
    .output(BulkImageSearchResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CatalogCollections: t.procedure
    .input(
      z.object({
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(2).max(50).default(20).exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
        shared: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(CatalogCollectionDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CatalogCollections: t.procedure
    .input(CreateCatalogCollectionSchema)
    .output(CatalogCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CatalogCollectionsCollectionId: t.procedure
    .input(z.object({ collection_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CatalogCollectionsCollectionId: t.procedure
    .input(
      z.object({
        collection_id: z.string(),
        cover_asset: z.object({ id: z.string() }).exactOptional(),
        name: z.string().min(1).max(100000).exactOptional(),
        visibility: z.enum(['private', 'public']).exactOptional(),
      }),
    )
    .output(CatalogCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CatalogCollectionsCollectionIdItems: t.procedure
    .input(
      z.object({
        collection_id: z.string(),
        items: z.array(CreateCatalogCollectionItemSchema).min(1).max(50),
      }),
    )
    .output(CatalogCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CatalogCollectionsCollectionIdItems: t.procedure
    .input(
      z.object({
        collection_id: z.string(),
        items: z.array(RemoveCatalogCollectionItemSchema).min(1).max(50),
      }),
    )
    .output(CatalogCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CatalogSearch: t.procedure
    .input(
      z.object({
        sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(0).max(500).default(20).exactOptional(),
        query: z.string().exactOptional(),
        collection_id: z
          .array(z.string())
          .max(50)
          .meta({ examples: [['123456', '456789', '13579']] })
          .exactOptional(),
        asset_type: z
          .array(
            z.enum(['image', 'video', 'audio', 'elements', 'editorial-image', 'editorial-video']),
          )
          .meta({ examples: [['image', 'editorial-image']] })
          .exactOptional(),
      }),
    )
    .output(CatalogCollectionItemDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Contributors: t.procedure
    .input(z.object({ id: z.array(z.string()) }))
    .output(ContributorProfileDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ContributorsContributorId: t.procedure
    .input(z.object({ contributor_id: z.string() }))
    .output(ContributorProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ContributorsContributorIdCollections: t.procedure
    .input(
      z.object({
        contributor_id: z.string(),
        sort: z.enum(['newest', 'last_updated', 'item_count']).exactOptional(),
      }),
    )
    .output(CollectionDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ContributorsContributorIdCollectionsId: t.procedure
    .input(z.object({ contributor_id: z.string(), id: z.string() }))
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ContributorsContributorIdCollectionsIdItems: t.procedure
    .input(
      z.object({
        contributor_id: z.string(),
        id: z.string(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(50).default(20).exactOptional(),
        sort: z.enum(['newest', 'oldest']).exactOptional(),
      }),
    )
    .output(CollectionItemDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CvImages: t.procedure
    .input(ImageCreateRequestSchema)
    .output(ComputerVisionImageCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CvKeywords: t.procedure
    .input(z.object({ asset_id: z.xor([z.string(), z.string()]) }))
    .output(KeywordDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CvSimilarImages: t.procedure
    .input(
      z.object({
        asset_id: z.string(),
        license: z
          .array(z.enum(['commercial', 'editorial']))
          .default(['commercial'])
          .exactOptional(),
        safe: z.boolean().default(true).exactOptional(),
        language: LanguageSchema.exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(500).default(20).exactOptional(),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
      }),
    )
    .output(ImageSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CvSimilarVideos: t.procedure
    .input(
      z.object({
        asset_id: z.string(),
        license: z
          .array(z.enum(['commercial', 'editorial']))
          .default(['commercial'])
          .exactOptional(),
        safe: z.boolean().default(true).exactOptional(),
        language: LanguageSchema.exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(500).default(20).exactOptional(),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
      }),
    )
    .output(VideoSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialCategories: t.procedure.output(EditorialCategoryResultsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2EditorialImagesCategories: t.procedure
    .output(EditorialImageCategoryResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesLicenses: t.procedure
    .input(
      z.object({
        image_id: z.string().exactOptional(),
        license: z.string().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(0).max(200).default(20).exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
        username: z.string().exactOptional(),
        start_date: z.iso.datetime({ offset: true }).exactOptional(),
        end_date: z.iso.datetime({ offset: true }).exactOptional(),
        download_availability: z
          .enum(['all', 'downloadable', 'non_downloadable'])
          .default('all')
          .exactOptional(),
        team_history: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(DownloadHistoryDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EditorialImagesLicenses: t.procedure
    .input(LicenseEditorialContentRequestSchema)
    .output(LicenseEditorialContentResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesLivefeeds: t.procedure
    .input(
      z.object({
        country: z.string(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(50).default(20).exactOptional(),
      }),
    )
    .output(EditorialImageLivefeedListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesLivefeedsId: t.procedure
    .input(z.object({ id: z.string(), country: z.string() }))
    .output(EditorialImageLivefeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesLivefeedsIdItems: t.procedure
    .input(z.object({ id: z.string(), country: z.string() }))
    .output(EditorialImageContentDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesSearch: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        sort: z.enum(['relevant', 'newest', 'oldest']).default('relevant').exactOptional(),
        category: z.string().exactOptional(),
        country: z.string(),
        supplier_code: z.array(z.string()).exactOptional(),
        date_start: z.iso.date().exactOptional(),
        date_end: z.iso.date().exactOptional(),
        per_page: z.int().min(1).max(50).default(20).exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(EditorialSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesUpdated: t.procedure
    .input(
      z.object({
        type: z.enum(['edit', 'addition']),
        date_updated_start: z.iso.datetime({ offset: true }),
        date_updated_end: z.iso.datetime({ offset: true }),
        date_taken_start: z.iso.date().exactOptional(),
        date_taken_end: z.iso.date().exactOptional(),
        cursor: z.string().exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
        supplier_code: z.array(z.string().max(5)).exactOptional(),
        country: z.string(),
        per_page: z.int().min(100).max(500).default(500).exactOptional(),
      }),
    )
    .output(EditorialUpdatedResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesId: t.procedure
    .input(z.object({ id: z.string(), country: z.string() }))
    .output(EditorialContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EditorialLicenses: t.procedure
    .input(LicenseEditorialContentRequestSchema)
    .output(LicenseEditorialContentResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialLivefeeds: t.procedure
    .input(
      z.object({
        country: z.string(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(50).default(20).exactOptional(),
      }),
    )
    .output(EditorialLivefeedListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialLivefeedsId: t.procedure
    .input(z.object({ id: z.string(), country: z.string() }))
    .output(EditorialLivefeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialLivefeedsIdItems: t.procedure
    .input(z.object({ id: z.string(), country: z.string() }))
    .output(EditorialContentDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialSearch: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        sort: z.enum(['relevant', 'newest', 'oldest']).default('relevant').exactOptional(),
        category: z.string().exactOptional(),
        country: z.string(),
        supplier_code: z.array(z.string()).exactOptional(),
        date_start: z.iso.date().exactOptional(),
        date_end: z.iso.date().exactOptional(),
        per_page: z.int().min(1).max(50).default(20).exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(EditorialSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialUpdated: t.procedure
    .input(
      z.object({
        type: z.enum(['edit', 'addition']),
        date_updated_start: z.iso.datetime({ offset: true }),
        date_updated_end: z.iso.datetime({ offset: true }),
        date_taken_start: z.iso.date().exactOptional(),
        date_taken_end: z.iso.date().exactOptional(),
        cursor: z.string().exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
        supplier_code: z.array(z.string().max(5)).exactOptional(),
        country: z.string(),
        per_page: z.int().min(100).max(500).default(500).exactOptional(),
      }),
    )
    .output(EditorialUpdatedResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialVideosCategories: t.procedure
    .output(EditorialVideoCategoryResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialVideosLicenses: t.procedure
    .input(
      z.object({
        video_id: z.string().exactOptional(),
        license: z.string().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(0).max(200).default(20).exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
        username: z.string().exactOptional(),
        start_date: z.iso.datetime({ offset: true }).exactOptional(),
        end_date: z.iso.datetime({ offset: true }).exactOptional(),
        download_availability: z
          .enum(['all', 'downloadable', 'non_downloadable'])
          .default('all')
          .exactOptional(),
        team_history: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(DownloadHistoryDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EditorialVideosLicenses: t.procedure
    .input(LicenseEditorialVideoContentRequestSchema)
    .output(LicenseEditorialContentResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialVideosSearch: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        sort: z.enum(['relevant', 'newest', 'oldest']).default('relevant').exactOptional(),
        category: z.string().exactOptional(),
        country: z.string(),
        supplier_code: z.array(z.string()).exactOptional(),
        date_start: z.iso.date().exactOptional(),
        date_end: z.iso.date().exactOptional(),
        resolution: z.enum(['4k', 'high_definition', 'standard_definition']).exactOptional(),
        fps: z.number().exactOptional(),
        per_page: z.int().min(1).max(50).default(20).exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(EditorialVideoSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialVideosId: t.procedure
    .input(z.object({ id: z.string(), country: z.string(), search_id: z.string().exactOptional() }))
    .output(EditorialVideoContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialId: t.procedure
    .input(z.object({ id: z.string(), country: z.string(), search_id: z.string().exactOptional() }))
    .output(EditorialContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Images: t.procedure
    .input(
      z.object({
        id: z.array(z.string()).max(500),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
        search_id: z.string().exactOptional(),
      }),
    )
    .output(ImageDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Images: t.procedure
    .input(ImageCreateRequestSchema)
    .output(ImageCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesCategories: t.procedure
    .input(z.object({ language: LanguageSchema.exactOptional() }))
    .output(CategoryDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesCollections: t.procedure
    .input(
      z.object({
        embed: z.array(z.enum(['share_code', 'share_url'])).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(150).default(100).exactOptional(),
      }),
    )
    .output(CollectionDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ImagesCollections: t.procedure
    .input(CollectionCreateRequestSchema)
    .output(CollectionCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesCollectionsFeatured: t.procedure
    .input(
      z.object({
        embed: z.literal('share_url').exactOptional(),
        type: z.array(z.enum(['photo', 'editorial', 'vector'])).exactOptional(),
        asset_hint: z.enum(['1x', '2x']).default('1x').exactOptional(),
      }),
    )
    .output(FeaturedCollectionDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesCollectionsFeaturedId: t.procedure
    .input(
      z.object({
        id: z.string(),
        embed: z.literal('share_url').exactOptional(),
        asset_hint: z.enum(['1x', '2x']).default('1x').exactOptional(),
      }),
    )
    .output(FeaturedCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesCollectionsFeaturedIdItems: t.procedure
    .input(
      z.object({
        id: z.string(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(150).default(100).exactOptional(),
      }),
    )
    .output(CollectionItemDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesCollectionsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        embed: z.array(z.enum(['share_code', 'share_url'])).exactOptional(),
        share_code: z.string().exactOptional(),
      }),
    )
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ImagesCollectionsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().meta({ description: 'The new name of the collection' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ImagesCollectionsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2ImagesCollectionsIdItems: t.procedure
    .input(
      z.object({
        id: z.string(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(150).default(100).exactOptional(),
        share_code: z.string().exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('oldest').exactOptional(),
      }),
    )
    .output(CollectionItemDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ImagesCollectionsIdItems: t.procedure
    .input(
      z.object({
        id: z.string(),
        items: z.array(CollectionItemSchema).meta({ description: 'List of items' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ImagesCollectionsIdItems: t.procedure
    .input(z.object({ id: z.string(), item_id: z.array(z.string()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesLicenses: t.procedure
    .input(
      z.object({
        image_id: z
          .string()
          .regex(/^[1-9]\d*$/)
          .exactOptional(),
        license: z.string().regex(/^.+$/).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(200).default(20).exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
        username: z.string().exactOptional(),
        start_date: z.iso.datetime({ offset: true }).exactOptional(),
        end_date: z.iso.datetime({ offset: true }).exactOptional(),
        download_availability: z
          .enum(['all', 'downloadable', 'non_downloadable'])
          .default('all')
          .exactOptional(),
        team_history: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(DownloadHistoryDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ImagesLicenses: t.procedure
    .input(
      z.object({
        subscription_id: z.string().exactOptional(),
        format: z.enum(['eps', 'jpg']).exactOptional(),
        size: z
          .enum(['small', 'medium', 'huge', 'vector', 'custom'])
          .default('huge')
          .exactOptional(),
        search_id: z.string().exactOptional(),
        images: z
          .array(z.union([LicenseImageSchema, LicenseImageVectorSchema]))
          .max(50)
          .meta({ description: 'Images to create licenses for' }),
      }),
    )
    .output(LicenseImageResultDataListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ImagesLicensesIdDownloads: t.procedure
    .input(
      z.object({
        id: z.string(),
        auth_cookie: CookieSchema.meta({
          description: '(Deprecated)',
          deprecated: true,
        }).exactOptional(),
        show_modal: z
          .boolean()
          .meta({ description: '(Deprecated)', deprecated: true })
          .exactOptional(),
        size: z
          .enum(['small', 'medium', 'huge', 'supersize', 'vector'])
          .meta({ description: 'Size of the image' })
          .exactOptional(),
        verification_code: z
          .string()
          .meta({ description: '(Deprecated)', deprecated: true })
          .exactOptional(),
      }),
    )
    .output(UrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesRecommendations: t.procedure
    .input(
      z.object({
        id: z.array(z.string()),
        max_items: z.int().min(1).max(500).default(20).exactOptional(),
        safe: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(RecommendationDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesSearch: t.procedure
    .input(
      z.object({
        added_date: z.iso.date().exactOptional(),
        added_date_start: z.iso.date().exactOptional(),
        aspect_ratio_min: z.number().positive().exactOptional(),
        aspect_ratio_max: z.number().positive().exactOptional(),
        aspect_ratio: z.number().positive().exactOptional(),
        ai_search: z.boolean().exactOptional(),
        ai_labels_limit: z.int().min(0).max(500).default(20).exactOptional(),
        ai_industry: z
          .enum(['automotive', 'cpg', 'finance', 'healthcare', 'retail', 'technology'])
          .exactOptional(),
        ai_objective: z.enum(['awareness', 'traffic', 'conversions']).exactOptional(),
        added_date_end: z.iso.date().exactOptional(),
        category: z.string().exactOptional(),
        color: z.string().exactOptional(),
        contributor: z.array(z.string()).exactOptional(),
        contributor_country: z.xor([z.array(z.string()), z.array(z.string())]).exactOptional(),
        fields: z.string().exactOptional(),
        height: z.int().exactOptional(),
        height_from: z.int().exactOptional(),
        height_to: z.int().exactOptional(),
        image_type: z.array(z.enum(['photo', 'illustration', 'vector'])).exactOptional(),
        keyword_safe_search: z.boolean().default(true).exactOptional(),
        language: LanguageSchema.exactOptional(),
        license: z
          .array(z.enum(['commercial', 'editorial', 'enhanced']).default('commercial'))
          .exactOptional(),
        model: z.array(z.string()).exactOptional(),
        orientation: z.enum(['horizontal', 'vertical']).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(0).max(500).default(20).exactOptional(),
        people_model_released: z.boolean().exactOptional(),
        people_age: z
          .enum(['infants', 'children', 'teenagers', '20s', '30s', '40s', '50s', '60s', 'older'])
          .exactOptional(),
        people_ethnicity: z
          .array(
            z.enum([
              'african',
              'african_american',
              'black',
              'brazilian',
              'chinese',
              'caucasian',
              'east_asian',
              'hispanic',
              'japanese',
              'middle_eastern',
              'native_american',
              'pacific_islander',
              'south_asian',
              'southeast_asian',
              'other',
              'NOT african',
              'NOT african_american',
              'NOT black',
              'NOT brazilian',
              'NOT chinese',
              'NOT caucasian',
              'NOT east_asian',
              'NOT hispanic',
              'NOT japanese',
              'NOT middle_eastern',
              'NOT native_american',
              'NOT pacific_islander',
              'NOT south_asian',
              'NOT southeast_asian',
              'NOT other',
            ]),
          )
          .exactOptional(),
        people_gender: z.enum(['male', 'female', 'both']).exactOptional(),
        people_number: z.int().min(0).max(4).exactOptional(),
        query: z.string().exactOptional(),
        region: z.union([z.string(), z.ipv4()]).exactOptional(),
        safe: z.boolean().default(true).exactOptional(),
        sort: z
          .enum(['newest', 'popular', 'relevance', 'random'])
          .default('popular')
          .exactOptional(),
        spellcheck_query: z.boolean().default(true).exactOptional(),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
        width: z.int().exactOptional(),
        width_from: z.int().exactOptional(),
        width_to: z.int().exactOptional(),
      }),
    )
    .output(ImageSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesSearchSuggestions: t.procedure
    .input(
      z.object({ query: z.string(), limit: z.int().min(1).max(25).default(10).exactOptional() }),
    )
    .output(SuggestionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ImagesSearchSuggestions: t.procedure
    .input(SearchEntitiesRequestSchema)
    .output(SearchEntitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesUpdated: t.procedure
    .input(
      z.object({
        type: z.array(z.enum(['addition', 'deletion', 'edit'])).exactOptional(),
        start_date: z.iso.date().exactOptional(),
        end_date: z.iso.date().exactOptional(),
        interval: z.string().default('1 HOUR').exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(2000).default(100).exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
      }),
    )
    .output(UpdatedMediaDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        language: LanguageSchema.exactOptional(),
        view: z.enum(['minimal', 'full']).default('full').exactOptional(),
        search_id: z.string().exactOptional(),
      }),
    )
    .output(ImageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesIdSimilar: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^([1-9]\d*)|(U[a-zA-Z0-9]+)$/),
        language: LanguageSchema.exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(500).default(20).exactOptional(),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
      }),
    )
    .output(ImageSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OauthAccessToken: t.procedure
    .input(
      z.object({
        client_id: z.string().meta({ description: 'Client ID (Consumer Key) of your application' }),
        client_secret: z
          .string()
          .meta({ description: 'Client Secret (Consumer Secret) of your application' })
          .exactOptional(),
        code: z
          .string()
          .meta({
            description:
              'Response code from the /oauth/authorize flow; required if grant_type=authorization_code',
          })
          .exactOptional(),
        expires: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether or not the token expires, expiring tokens come with a refresh_token to renew the access_token',
          })
          .exactOptional(),
        grant_type: z
          .enum(['authorization_code', 'client_credentials', 'refresh_token'])
          .meta({
            description:
              'Grant type: authorization_code generates user tokens, client_credentials generates short-lived client grants',
          }),
        realm: z
          .enum(['customer', 'contributor'])
          .default('customer')
          .meta({ description: "User type to be authorized (usually 'customer')" })
          .exactOptional(),
        refresh_token: z
          .string()
          .meta({
            description:
              'Pass this along with grant_type=refresh_token to get a fresh access token',
          })
          .exactOptional(),
      }),
    )
    .output(OauthAccessTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthAuthorize: t.procedure
    .input(
      z.object({
        client_id: z.string(),
        realm: z.enum(['customer', 'contributor']).default('customer').exactOptional(),
        redirect_uri: z.string(),
        response_type: z.literal('code'),
        scope: z.string().default('user.view').exactOptional(),
        state: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Sfx: t.procedure
    .input(
      z.object({
        id: z.array(z.string()).max(500),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
        language: LanguageSchema.exactOptional(),
        library: z.enum(['shutterstock', 'premier', 'premiumbeat']).exactOptional(),
        search_id: z.string().exactOptional(),
      }),
    )
    .output(SFXDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SfxLicenses: t.procedure
    .input(
      z.object({
        sfx_id: z
          .string()
          .regex(/^[1-9]\d*$/)
          .exactOptional(),
        license: z.string().regex(/^.+$/).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(200).default(20).exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
        username: z.string().regex(/^.+$/).exactOptional(),
        start_date: z.iso.datetime({ offset: true }).exactOptional(),
        end_date: z.iso.datetime({ offset: true }).exactOptional(),
        license_id: z.string().regex(/^.+$/).exactOptional(),
        download_availability: z
          .enum(['all', 'downloadable', 'non_downloadable'])
          .default('all')
          .exactOptional(),
        team_history: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(DownloadHistoryDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SfxLicenses: t.procedure
    .input(LicenseSFXRequestSchema)
    .output(LicenseSFXResultDataListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SfxLicensesIdDownloads: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SfxUrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SfxSearch: t.procedure
    .input(
      z.object({
        added_date: z.iso.date().exactOptional(),
        added_date_start: z.iso.date().exactOptional(),
        added_date_end: z.iso.date().exactOptional(),
        duration: z.int().exactOptional(),
        duration_from: z.int().exactOptional(),
        duration_to: z.int().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(500).default(20).exactOptional(),
        query: z.string().exactOptional(),
        safe: z.boolean().default(true).exactOptional(),
        sort: z
          .enum(['popular', 'newest', 'relevance', 'random', 'oldest'])
          .default('popular')
          .exactOptional(),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
        language: LanguageSchema.exactOptional(),
      }),
    )
    .output(SFXSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SfxId: t.procedure
    .input(
      z.object({
        id: z.int(),
        language: LanguageSchema.exactOptional(),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
        library: z.enum(['shutterstock', 'premier', 'premiumbeat']).exactOptional(),
        search_id: z.string().exactOptional(),
      }),
    )
    .output(SFXSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Test: t.procedure
    .input(z.object({ text: z.string().default('ok').exactOptional() }))
    .output(TestEchoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TestValidate: t.procedure
    .input(z.object({ id: z.int(), tag: z.array(z.string()).exactOptional() }))
    .output(TestValidateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2User: t.procedure.output(UserDetailsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserAccessToken: t.procedure.output(AccessTokenDetailsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserSubscriptions: t.procedure.output(SubscriptionDataListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2Videos: t.procedure
    .input(
      z.object({
        id: z.array(z.string()).min(1).max(500),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
        search_id: z.string().exactOptional(),
      }),
    )
    .output(VideoDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosCategories: t.procedure
    .input(z.object({ language: LanguageSchema.exactOptional() }))
    .output(CategoryDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosCollections: t.procedure
    .input(
      z.object({
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(150).default(100).exactOptional(),
        embed: z.array(z.enum(['share_code', 'share_url'])).exactOptional(),
      }),
    )
    .output(CollectionDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VideosCollections: t.procedure
    .input(CollectionCreateRequestSchema)
    .output(CollectionCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosCollectionsFeatured: t.procedure
    .input(z.object({ embed: z.literal('share_url').exactOptional() }))
    .output(FeaturedCollectionDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosCollectionsFeaturedId: t.procedure
    .input(z.object({ id: z.string(), embed: z.literal('share_url').exactOptional() }))
    .output(FeaturedCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosCollectionsFeaturedIdItems: t.procedure
    .input(
      z.object({
        id: z.string(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(150).default(100).exactOptional(),
      }),
    )
    .output(VideoCollectionItemDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosCollectionsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        embed: z.array(z.enum(['share_code', 'share_url'])).exactOptional(),
        share_code: z.string().exactOptional(),
      }),
    )
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VideosCollectionsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().meta({ description: 'The new name of the collection' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2VideosCollectionsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2VideosCollectionsIdItems: t.procedure
    .input(
      z.object({
        id: z.string(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(150).default(100).exactOptional(),
        share_code: z.string().exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('oldest').exactOptional(),
      }),
    )
    .output(CollectionItemDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VideosCollectionsIdItems: t.procedure
    .input(
      z.object({
        id: z.string(),
        items: z.array(CollectionItemSchema).meta({ description: 'List of items' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2VideosCollectionsIdItems: t.procedure
    .input(z.object({ id: z.string(), item_id: z.array(z.string()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosLicenses: t.procedure
    .input(
      z.object({
        video_id: z
          .string()
          .regex(/^[1-9]\d*$/)
          .exactOptional(),
        license: z.string().regex(/^.+$/).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(200).default(20).exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
        username: z.string().exactOptional(),
        start_date: z.iso.datetime({ offset: true }).exactOptional(),
        end_date: z.iso.datetime({ offset: true }).exactOptional(),
        download_availability: z
          .enum(['all', 'downloadable', 'non_downloadable'])
          .default('all')
          .exactOptional(),
        team_history: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(DownloadHistoryDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VideosLicenses: t.procedure
    .input(
      z.object({
        subscription_id: z.string().exactOptional(),
        size: z.enum(['web', 'sd', 'hd', '4k']).default('web').exactOptional(),
        search_id: z.string().exactOptional(),
        videos: z.array(LicenseVideoSchema).max(50).meta({ description: 'Videos to license' }),
      }),
    )
    .output(LicenseVideoResultDataListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VideosLicensesIdDownloads: t.procedure
    .input(
      z.object({
        id: z.string(),
        auth_cookie: CookieSchema.meta({
          description: '(Deprecated)',
          deprecated: true,
        }).exactOptional(),
        show_modal: z
          .boolean()
          .meta({ description: '(Deprecated)', deprecated: true })
          .exactOptional(),
        size: z
          .enum(['web', 'sd', 'hd', '4k'])
          .meta({ description: 'Size of the video' })
          .exactOptional(),
        verification_code: z
          .string()
          .meta({ description: '(Deprecated)', deprecated: true })
          .exactOptional(),
      }),
    )
    .output(UrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosSearch: t.procedure
    .input(
      z.object({
        added_date: z.iso.date().exactOptional(),
        added_date_start: z.iso.date().exactOptional(),
        added_date_end: z.iso.date().exactOptional(),
        aspect_ratio: z.enum(['4_3', '16_9', 'nonstandard']).exactOptional(),
        category: z.string().exactOptional(),
        contributor: z.array(z.string()).exactOptional(),
        contributor_country: z.array(z.string()).exactOptional(),
        duration: z.int().exactOptional(),
        duration_from: z.int().exactOptional(),
        duration_to: z.int().exactOptional(),
        fps: z.number().exactOptional(),
        fps_from: z.number().exactOptional(),
        fps_to: z.number().exactOptional(),
        keyword_safe_search: z.boolean().default(true).exactOptional(),
        language: LanguageSchema.exactOptional(),
        license: z.array(z.enum(['commercial', 'editorial']).default('commercial')).exactOptional(),
        model: z.array(z.string()).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(0).max(500).default(20).exactOptional(),
        people_age: z
          .enum(['infants', 'children', 'teenagers', '20s', '30s', '40s', '50s', '60s', 'older'])
          .exactOptional(),
        people_ethnicity: z
          .array(
            z.enum([
              'african',
              'african_american',
              'black',
              'brazilian',
              'chinese',
              'caucasian',
              'east_asian',
              'hispanic',
              'japanese',
              'middle_eastern',
              'native_american',
              'pacific_islander',
              'south_asian',
              'southeast_asian',
              'other',
            ]),
          )
          .exactOptional(),
        people_gender: z.enum(['male', 'female', 'both']).exactOptional(),
        people_number: z.int().min(0).max(4).exactOptional(),
        people_model_released: z.boolean().exactOptional(),
        query: z.string().exactOptional(),
        resolution: z.enum(['4k', 'standard_definition', 'high_definition']).exactOptional(),
        safe: z.boolean().default(true).exactOptional(),
        sort: z
          .enum(['newest', 'popular', 'relevance', 'random'])
          .default('popular')
          .exactOptional(),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
      }),
    )
    .output(VideoSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosSearchSuggestions: t.procedure
    .input(
      z.object({ query: z.string(), limit: z.int().min(1).max(25).default(10).exactOptional() }),
    )
    .output(SuggestionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosUpdated: t.procedure
    .input(
      z.object({
        start_date: z.iso.date().exactOptional(),
        end_date: z.iso.date().exactOptional(),
        interval: z.string().default('1 HOUR').exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(2000).default(100).exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
      }),
    )
    .output(UpdatedMediaDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosId: t.procedure
    .input(
      z.object({
        id: z.string(),
        language: LanguageSchema.exactOptional(),
        view: z.enum(['minimal', 'full']).default('full').exactOptional(),
        search_id: z.string().exactOptional(),
      }),
    )
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosIdSimilar: t.procedure
    .input(
      z.object({
        id: z.string(),
        language: LanguageSchema.exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(500).default(20).exactOptional(),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
      }),
    )
    .output(VideoSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
