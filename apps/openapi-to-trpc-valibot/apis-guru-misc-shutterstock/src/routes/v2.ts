import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        render_speed_over: v.optional(v.number()),
        band_id: v.optional(v.string()),
        band_name: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
        id: v.optional(v.pipe(v.array(v.string()), v.maxLength(20))),
        instrument_name: v.optional(v.string()),
        instrument_id: v.optional(v.string()),
        tempo: v.optional(v.number()),
        tempo_to: v.optional(v.number()),
        tempo_from: v.optional(v.number()),
        name: v.optional(v.string()),
        tag: v.optional(v.string()),
      }),
    )
    .output(DescriptorsListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AiAudioInstruments: t.procedure
    .input(
      v.object({
        id: v.optional(v.array(v.string())),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        name: v.optional(v.string()),
        tag: v.optional(v.string()),
      }),
    )
    .output(InstrumentsListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AiAudioRenders: t.procedure
    .input(v.object({ id: v.array(v.string()) }))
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
      v.object({
        id: v.pipe(
          v.array(v.pipe(v.string(), v.regex(/^[1-9]\d*$/))),
          v.minLength(1),
          v.maxLength(500),
        ),
        view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
        search_id: v.optional(v.string()),
      }),
    )
    .output(AudioDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioCollections: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(150)), 100),
        embed: v.optional(v.array(v.picklist(['share_code', 'share_url']))),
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
      v.object({
        id: v.string(),
        embed: v.optional(v.array(v.picklist(['share_code', 'share_url']))),
        share_code: v.optional(v.string()),
      }),
    )
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AudioCollectionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.pipe(v.string(), v.description('The new name of the collection')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AudioCollectionsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2AudioCollectionsIdItems: t.procedure
    .input(
      v.object({
        id: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(150)), 100),
        share_code: v.optional(v.string()),
        sort: v.optional(v.picklist(['newest', 'oldest']), 'oldest'),
      }),
    )
    .output(CollectionItemDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AudioCollectionsIdItems: t.procedure
    .input(
      v.object({
        id: v.string(),
        items: v.pipe(v.array(CollectionItemSchema), v.description('List of items')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AudioCollectionsIdItems: t.procedure
    .input(v.object({ id: v.string(), item_id: v.optional(v.array(v.string())) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioGenres: t.procedure
    .input(v.partial(v.object({ language: v.string() })))
    .output(GenreListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioInstruments: t.procedure
    .input(v.partial(v.object({ language: v.string() })))
    .output(InstrumentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioLicenses: t.procedure
    .input(
      v.object({
        audio_id: v.optional(v.string()),
        license: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(200)), 20),
        sort: v.optional(v.picklist(['newest', 'oldest']), 'newest'),
        username: v.optional(v.string()),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        download_availability: v.optional(
          v.picklist(['all', 'downloadable', 'non_downloadable']),
          'all',
        ),
        team_history: v.optional(v.boolean(), false),
      }),
    )
    .output(DownloadHistoryDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AudioLicenses: t.procedure
    .input(
      v.object({
        license: v.optional(
          v.picklist([
            'audio_platform',
            'premier_music_basic',
            'premier_music_extended',
            'premier_music_pro',
            'premier_music_comp',
            'asset_all_music',
          ]),
        ),
        search_id: v.optional(v.string()),
        audio: v.pipe(
          v.pipe(v.array(LicenseAudioSchema), v.maxLength(50)),
          v.description('List of audio tracks to license'),
        ),
      }),
    )
    .output(LicenseAudioResultDataListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AudioLicensesIdDownloads: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AudioUrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioMoods: t.procedure
    .input(v.partial(v.object({ language: v.string() })))
    .output(MoodListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioSearch: t.procedure
    .input(
      v.object({
        artists: v.optional(v.array(v.string())),
        bpm: v.optional(v.pipe(v.number(), v.integer())),
        bpm_from: v.optional(v.pipe(v.number(), v.integer())),
        bpm_to: v.optional(v.pipe(v.number(), v.integer())),
        duration: v.optional(v.pipe(v.number(), v.integer())),
        duration_from: v.optional(v.pipe(v.number(), v.integer())),
        duration_to: v.optional(v.pipe(v.number(), v.integer())),
        genre: v.optional(v.array(v.string())),
        is_instrumental: v.optional(v.boolean()),
        instruments: v.optional(v.array(v.string())),
        moods: v.optional(v.array(v.string())),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(500)), 20),
        query: v.optional(v.string()),
        sort: v.optional(
          v.picklist(['score', 'ranking_all', 'artist', 'title', 'bpm', 'freshness', 'duration']),
        ),
        sort_order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        vocal_description: v.optional(v.string()),
        view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
        fields: v.optional(v.string()),
        library: v.optional(v.picklist(['shutterstock', 'premier']), 'premier'),
        language: v.optional(v.string()),
      }),
    )
    .output(AudioSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        view: v.optional(v.picklist(['minimal', 'full']), 'full'),
        search_id: v.optional(v.string()),
      }),
    )
    .output(AudioSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BulkSearchImages: t.procedure
    .input(
      v.object({
        added_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        added_date_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        aspect_ratio_min: v.optional(v.pipe(v.number(), v.gtValue(0))),
        aspect_ratio_max: v.optional(v.pipe(v.number(), v.gtValue(0))),
        aspect_ratio: v.optional(v.pipe(v.number(), v.gtValue(0))),
        added_date_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        category: v.optional(v.string()),
        color: v.optional(v.string()),
        contributor: v.optional(v.array(v.string())),
        contributor_country: v.optional(v.union([v.array(v.string()), v.array(v.string())])),
        fields: v.optional(v.string()),
        height: v.optional(v.pipe(v.number(), v.integer())),
        height_from: v.optional(v.pipe(v.number(), v.integer())),
        height_to: v.optional(v.pipe(v.number(), v.integer())),
        image_type: v.optional(v.array(v.picklist(['photo', 'illustration', 'vector']))),
        keyword_safe_search: v.optional(v.boolean(), true),
        language: v.optional(LanguageSchema),
        license: v.optional(
          v.array(v.optional(v.picklist(['commercial', 'editorial', 'enhanced']), 'commercial')),
        ),
        model: v.optional(v.array(v.string())),
        orientation: v.optional(v.picklist(['horizontal', 'vertical'])),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20)), 20),
        people_model_released: v.optional(v.boolean()),
        people_age: v.optional(
          v.picklist([
            'infants',
            'children',
            'teenagers',
            '20s',
            '30s',
            '40s',
            '50s',
            '60s',
            'older',
          ]),
        ),
        people_ethnicity: v.optional(
          v.array(
            v.picklist([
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
          ),
        ),
        people_gender: v.optional(v.picklist(['male', 'female', 'both'])),
        people_number: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4))),
        region: v.optional(v.union([v.string(), v.pipe(v.string(), v.ipv4())])),
        safe: v.optional(v.boolean(), true),
        sort: v.optional(v.picklist(['newest', 'popular', 'relevance', 'random']), 'popular'),
        spellcheck_query: v.optional(v.boolean(), true),
        view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
        width: v.optional(v.pipe(v.number(), v.integer())),
        width_from: v.optional(v.pipe(v.number(), v.integer())),
        width_to: v.optional(v.pipe(v.number(), v.integer())),
        body: BulkImageSearchRequestSchema,
      }),
    )
    .output(BulkImageSearchResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CatalogCollections: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(50)), 20),
        sort: v.optional(v.picklist(['newest', 'oldest']), 'newest'),
        shared: v.optional(v.boolean(), false),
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
    .input(v.object({ collection_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CatalogCollectionsCollectionId: t.procedure
    .input(
      v.object({
        collection_id: v.string(),
        cover_asset: v.optional(v.object({ id: v.string() })),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100000))),
        visibility: v.optional(v.picklist(['private', 'public'])),
      }),
    )
    .output(CatalogCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CatalogCollectionsCollectionIdItems: t.procedure
    .input(
      v.object({
        collection_id: v.string(),
        items: v.pipe(v.array(CreateCatalogCollectionItemSchema), v.minLength(1), v.maxLength(50)),
      }),
    )
    .output(CatalogCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CatalogCollectionsCollectionIdItems: t.procedure
    .input(
      v.object({
        collection_id: v.string(),
        items: v.pipe(v.array(RemoveCatalogCollectionItemSchema), v.minLength(1), v.maxLength(50)),
      }),
    )
    .output(CatalogCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CatalogSearch: t.procedure
    .input(
      v.object({
        sort: v.optional(v.picklist(['newest', 'oldest']), 'newest'),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(500)), 20),
        query: v.optional(v.string()),
        collection_id: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(50)),
            v.metadata({ examples: [['123456', '456789', '13579']] }),
          ),
        ),
        asset_type: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'image',
                'video',
                'audio',
                'elements',
                'editorial-image',
                'editorial-video',
              ]),
            ),
            v.metadata({ examples: [['image', 'editorial-image']] }),
          ),
        ),
      }),
    )
    .output(CatalogCollectionItemDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Contributors: t.procedure
    .input(v.object({ id: v.array(v.string()) }))
    .output(ContributorProfileDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ContributorsContributorId: t.procedure
    .input(v.object({ contributor_id: v.string() }))
    .output(ContributorProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ContributorsContributorIdCollections: t.procedure
    .input(
      v.object({
        contributor_id: v.string(),
        sort: v.optional(v.picklist(['newest', 'last_updated', 'item_count'])),
      }),
    )
    .output(CollectionDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ContributorsContributorIdCollectionsId: t.procedure
    .input(v.object({ contributor_id: v.string(), id: v.string() }))
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ContributorsContributorIdCollectionsIdItems: t.procedure
    .input(
      v.object({
        contributor_id: v.string(),
        id: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 20),
        sort: v.optional(v.picklist(['newest', 'oldest'])),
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
    .input(v.object({ asset_id: v.union([v.string(), v.string()]) }))
    .output(KeywordDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CvSimilarImages: t.procedure
    .input(
      v.object({
        asset_id: v.string(),
        license: v.optional(v.array(v.picklist(['commercial', 'editorial'])), ['commercial']),
        safe: v.optional(v.boolean(), true),
        language: v.optional(LanguageSchema),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 20),
        view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
      }),
    )
    .output(ImageSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CvSimilarVideos: t.procedure
    .input(
      v.object({
        asset_id: v.string(),
        license: v.optional(v.array(v.picklist(['commercial', 'editorial'])), ['commercial']),
        safe: v.optional(v.boolean(), true),
        language: v.optional(LanguageSchema),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 20),
        view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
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
      v.object({
        image_id: v.optional(v.string()),
        license: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(200)), 20),
        sort: v.optional(v.picklist(['newest', 'oldest']), 'newest'),
        username: v.optional(v.string()),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        download_availability: v.optional(
          v.picklist(['all', 'downloadable', 'non_downloadable']),
          'all',
        ),
        team_history: v.optional(v.boolean(), false),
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
      v.object({
        country: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 20),
      }),
    )
    .output(EditorialImageLivefeedListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesLivefeedsId: t.procedure
    .input(v.object({ id: v.string(), country: v.string() }))
    .output(EditorialImageLivefeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesLivefeedsIdItems: t.procedure
    .input(v.object({ id: v.string(), country: v.string() }))
    .output(EditorialImageContentDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesSearch: t.procedure
    .input(
      v.object({
        query: v.optional(v.string()),
        sort: v.optional(v.picklist(['relevant', 'newest', 'oldest']), 'relevant'),
        category: v.optional(v.string()),
        country: v.string(),
        supplier_code: v.optional(v.array(v.string())),
        date_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        date_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 20),
        cursor: v.optional(v.string()),
      }),
    )
    .output(EditorialSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesUpdated: t.procedure
    .input(
      v.object({
        type: v.picklist(['edit', 'addition']),
        date_updated_start: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        date_updated_end: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        date_taken_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        date_taken_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        cursor: v.optional(v.string()),
        sort: v.optional(v.picklist(['newest', 'oldest']), 'newest'),
        supplier_code: v.optional(v.array(v.pipe(v.string(), v.maxCodePoints(5)))),
        country: v.string(),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(500)),
          500,
        ),
      }),
    )
    .output(EditorialUpdatedResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesId: t.procedure
    .input(v.object({ id: v.string(), country: v.string() }))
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
      v.object({
        country: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 20),
      }),
    )
    .output(EditorialLivefeedListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialLivefeedsId: t.procedure
    .input(v.object({ id: v.string(), country: v.string() }))
    .output(EditorialLivefeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialLivefeedsIdItems: t.procedure
    .input(v.object({ id: v.string(), country: v.string() }))
    .output(EditorialContentDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialSearch: t.procedure
    .input(
      v.object({
        query: v.optional(v.string()),
        sort: v.optional(v.picklist(['relevant', 'newest', 'oldest']), 'relevant'),
        category: v.optional(v.string()),
        country: v.string(),
        supplier_code: v.optional(v.array(v.string())),
        date_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        date_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 20),
        cursor: v.optional(v.string()),
      }),
    )
    .output(EditorialSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialUpdated: t.procedure
    .input(
      v.object({
        type: v.picklist(['edit', 'addition']),
        date_updated_start: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        date_updated_end: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        date_taken_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        date_taken_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        cursor: v.optional(v.string()),
        sort: v.optional(v.picklist(['newest', 'oldest']), 'newest'),
        supplier_code: v.optional(v.array(v.pipe(v.string(), v.maxCodePoints(5)))),
        country: v.string(),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(500)),
          500,
        ),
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
      v.object({
        video_id: v.optional(v.string()),
        license: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(200)), 20),
        sort: v.optional(v.picklist(['newest', 'oldest']), 'newest'),
        username: v.optional(v.string()),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        download_availability: v.optional(
          v.picklist(['all', 'downloadable', 'non_downloadable']),
          'all',
        ),
        team_history: v.optional(v.boolean(), false),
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
      v.object({
        query: v.optional(v.string()),
        sort: v.optional(v.picklist(['relevant', 'newest', 'oldest']), 'relevant'),
        category: v.optional(v.string()),
        country: v.string(),
        supplier_code: v.optional(v.array(v.string())),
        date_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        date_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        resolution: v.optional(v.picklist(['4k', 'high_definition', 'standard_definition'])),
        fps: v.optional(v.number()),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 20),
        cursor: v.optional(v.string()),
      }),
    )
    .output(EditorialVideoSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialVideosId: t.procedure
    .input(v.object({ id: v.string(), country: v.string(), search_id: v.optional(v.string()) }))
    .output(EditorialVideoContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialId: t.procedure
    .input(v.object({ id: v.string(), country: v.string(), search_id: v.optional(v.string()) }))
    .output(EditorialContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Images: t.procedure
    .input(
      v.object({
        id: v.pipe(v.array(v.string()), v.maxLength(500)),
        view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
        search_id: v.optional(v.string()),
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
    .input(v.partial(v.object({ language: LanguageSchema })))
    .output(CategoryDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesCollections: t.procedure
    .input(
      v.object({
        embed: v.optional(v.array(v.picklist(['share_code', 'share_url']))),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(150)), 100),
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
      v.object({
        embed: v.optional(v.literal('share_url')),
        type: v.optional(v.array(v.picklist(['photo', 'editorial', 'vector']))),
        asset_hint: v.optional(v.picklist(['1x', '2x']), '1x'),
      }),
    )
    .output(FeaturedCollectionDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesCollectionsFeaturedId: t.procedure
    .input(
      v.object({
        id: v.string(),
        embed: v.optional(v.literal('share_url')),
        asset_hint: v.optional(v.picklist(['1x', '2x']), '1x'),
      }),
    )
    .output(FeaturedCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesCollectionsFeaturedIdItems: t.procedure
    .input(
      v.object({
        id: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(150)), 100),
      }),
    )
    .output(CollectionItemDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesCollectionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        embed: v.optional(v.array(v.picklist(['share_code', 'share_url']))),
        share_code: v.optional(v.string()),
      }),
    )
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ImagesCollectionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.pipe(v.string(), v.description('The new name of the collection')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ImagesCollectionsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2ImagesCollectionsIdItems: t.procedure
    .input(
      v.object({
        id: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(150)), 100),
        share_code: v.optional(v.string()),
        sort: v.optional(v.picklist(['newest', 'oldest']), 'oldest'),
      }),
    )
    .output(CollectionItemDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ImagesCollectionsIdItems: t.procedure
    .input(
      v.object({
        id: v.string(),
        items: v.pipe(v.array(CollectionItemSchema), v.description('List of items')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ImagesCollectionsIdItems: t.procedure
    .input(v.object({ id: v.string(), item_id: v.optional(v.array(v.string())) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesLicenses: t.procedure
    .input(
      v.object({
        image_id: v.optional(v.pipe(v.string(), v.regex(/^[1-9]\d*$/))),
        license: v.optional(v.pipe(v.string(), v.regex(/^.+$/))),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
        sort: v.optional(v.picklist(['newest', 'oldest']), 'newest'),
        username: v.optional(v.string()),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        download_availability: v.optional(
          v.picklist(['all', 'downloadable', 'non_downloadable']),
          'all',
        ),
        team_history: v.optional(v.boolean(), false),
      }),
    )
    .output(DownloadHistoryDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ImagesLicenses: t.procedure
    .input(
      v.object({
        subscription_id: v.optional(v.string()),
        format: v.optional(v.picklist(['eps', 'jpg'])),
        size: v.optional(v.picklist(['small', 'medium', 'huge', 'vector', 'custom']), 'huge'),
        search_id: v.optional(v.string()),
        images: v.pipe(
          v.pipe(v.array(v.union([LicenseImageSchema, LicenseImageVectorSchema])), v.maxLength(50)),
          v.description('Images to create licenses for'),
        ),
      }),
    )
    .output(LicenseImageResultDataListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ImagesLicensesIdDownloads: t.procedure
    .input(
      v.object({
        id: v.string(),
        auth_cookie: v.optional(
          v.pipe(CookieSchema, v.description('(Deprecated)'), v.metadata({ deprecated: true })),
        ),
        show_modal: v.optional(
          v.pipe(v.boolean(), v.description('(Deprecated)'), v.metadata({ deprecated: true })),
        ),
        size: v.optional(
          v.pipe(
            v.picklist(['small', 'medium', 'huge', 'supersize', 'vector']),
            v.description('Size of the image'),
          ),
        ),
        verification_code: v.optional(
          v.pipe(v.string(), v.description('(Deprecated)'), v.metadata({ deprecated: true })),
        ),
      }),
    )
    .output(UrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesRecommendations: t.procedure
    .input(
      v.object({
        id: v.array(v.string()),
        max_items: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 20),
        safe: v.optional(v.boolean(), true),
      }),
    )
    .output(RecommendationDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesSearch: t.procedure
    .input(
      v.object({
        added_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        added_date_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        aspect_ratio_min: v.optional(v.pipe(v.number(), v.gtValue(0))),
        aspect_ratio_max: v.optional(v.pipe(v.number(), v.gtValue(0))),
        aspect_ratio: v.optional(v.pipe(v.number(), v.gtValue(0))),
        ai_search: v.optional(v.boolean()),
        ai_labels_limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(500)),
          20,
        ),
        ai_industry: v.optional(
          v.picklist(['automotive', 'cpg', 'finance', 'healthcare', 'retail', 'technology']),
        ),
        ai_objective: v.optional(v.picklist(['awareness', 'traffic', 'conversions'])),
        added_date_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        category: v.optional(v.string()),
        color: v.optional(v.string()),
        contributor: v.optional(v.array(v.string())),
        contributor_country: v.optional(v.union([v.array(v.string()), v.array(v.string())])),
        fields: v.optional(v.string()),
        height: v.optional(v.pipe(v.number(), v.integer())),
        height_from: v.optional(v.pipe(v.number(), v.integer())),
        height_to: v.optional(v.pipe(v.number(), v.integer())),
        image_type: v.optional(v.array(v.picklist(['photo', 'illustration', 'vector']))),
        keyword_safe_search: v.optional(v.boolean(), true),
        language: v.optional(LanguageSchema),
        license: v.optional(
          v.array(v.optional(v.picklist(['commercial', 'editorial', 'enhanced']), 'commercial')),
        ),
        model: v.optional(v.array(v.string())),
        orientation: v.optional(v.picklist(['horizontal', 'vertical'])),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(500)), 20),
        people_model_released: v.optional(v.boolean()),
        people_age: v.optional(
          v.picklist([
            'infants',
            'children',
            'teenagers',
            '20s',
            '30s',
            '40s',
            '50s',
            '60s',
            'older',
          ]),
        ),
        people_ethnicity: v.optional(
          v.array(
            v.picklist([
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
          ),
        ),
        people_gender: v.optional(v.picklist(['male', 'female', 'both'])),
        people_number: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4))),
        query: v.optional(v.string()),
        region: v.optional(v.union([v.string(), v.pipe(v.string(), v.ipv4())])),
        safe: v.optional(v.boolean(), true),
        sort: v.optional(v.picklist(['newest', 'popular', 'relevance', 'random']), 'popular'),
        spellcheck_query: v.optional(v.boolean(), true),
        view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
        width: v.optional(v.pipe(v.number(), v.integer())),
        width_from: v.optional(v.pipe(v.number(), v.integer())),
        width_to: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ImageSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesSearchSuggestions: t.procedure
    .input(
      v.object({
        query: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)), 10),
      }),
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
      v.object({
        type: v.optional(v.array(v.picklist(['addition', 'deletion', 'edit']))),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        interval: v.optional(v.string(), '1 HOUR'),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2000)), 100),
        sort: v.optional(v.picklist(['newest', 'oldest']), 'newest'),
      }),
    )
    .output(UpdatedMediaDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        language: v.optional(LanguageSchema),
        view: v.optional(v.picklist(['minimal', 'full']), 'full'),
        search_id: v.optional(v.string()),
      }),
    )
    .output(ImageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesIdSimilar: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^([1-9]\d*)|(U[a-zA-Z0-9]+)$/)),
        language: v.optional(LanguageSchema),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 20),
        view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
      }),
    )
    .output(ImageSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OauthAccessToken: t.procedure
    .input(
      v.object({
        client_id: v.pipe(
          v.string(),
          v.description('Client ID (Consumer Key) of your application'),
        ),
        client_secret: v.optional(
          v.pipe(v.string(), v.description('Client Secret (Consumer Secret) of your application')),
        ),
        code: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Response code from the /oauth/authorize flow; required if grant_type=authorization_code',
            ),
          ),
        ),
        expires: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether or not the token expires, expiring tokens come with a refresh_token to renew the access_token',
          ),
        ),
        grant_type: v.pipe(
          v.picklist(['authorization_code', 'client_credentials', 'refresh_token']),
          v.description(
            'Grant type: authorization_code generates user tokens, client_credentials generates short-lived client grants',
          ),
        ),
        realm: v.pipe(
          v.optional(v.picklist(['customer', 'contributor']), 'customer'),
          v.description("User type to be authorized (usually 'customer')"),
        ),
        refresh_token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Pass this along with grant_type=refresh_token to get a fresh access token',
            ),
          ),
        ),
      }),
    )
    .output(OauthAccessTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthAuthorize: t.procedure
    .input(
      v.object({
        client_id: v.string(),
        realm: v.optional(v.picklist(['customer', 'contributor']), 'customer'),
        redirect_uri: v.string(),
        response_type: v.literal('code'),
        scope: v.optional(v.string(), 'user.view'),
        state: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Sfx: t.procedure
    .input(
      v.object({
        id: v.pipe(v.array(v.string()), v.maxLength(500)),
        view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
        language: v.optional(LanguageSchema),
        library: v.optional(v.picklist(['shutterstock', 'premier', 'premiumbeat'])),
        search_id: v.optional(v.string()),
      }),
    )
    .output(SFXDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SfxLicenses: t.procedure
    .input(
      v.object({
        sfx_id: v.optional(v.pipe(v.string(), v.regex(/^[1-9]\d*$/))),
        license: v.optional(v.pipe(v.string(), v.regex(/^.+$/))),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
        sort: v.optional(v.picklist(['newest', 'oldest']), 'newest'),
        username: v.optional(v.pipe(v.string(), v.regex(/^.+$/))),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        license_id: v.optional(v.pipe(v.string(), v.regex(/^.+$/))),
        download_availability: v.optional(
          v.picklist(['all', 'downloadable', 'non_downloadable']),
          'all',
        ),
        team_history: v.optional(v.boolean(), false),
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
    .input(v.object({ id: v.string() }))
    .output(SfxUrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SfxSearch: t.procedure
    .input(
      v.object({
        added_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        added_date_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        added_date_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        duration: v.optional(v.pipe(v.number(), v.integer())),
        duration_from: v.optional(v.pipe(v.number(), v.integer())),
        duration_to: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 20),
        query: v.optional(v.string()),
        safe: v.optional(v.boolean(), true),
        sort: v.optional(
          v.picklist(['popular', 'newest', 'relevance', 'random', 'oldest']),
          'popular',
        ),
        view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
        language: v.optional(LanguageSchema),
      }),
    )
    .output(SFXSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SfxId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        language: v.optional(LanguageSchema),
        view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
        library: v.optional(v.picklist(['shutterstock', 'premier', 'premiumbeat'])),
        search_id: v.optional(v.string()),
      }),
    )
    .output(SFXSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Test: t.procedure
    .input(v.object({ text: v.optional(v.string(), 'ok') }))
    .output(TestEchoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TestValidate: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), tag: v.optional(v.array(v.string())) }))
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
      v.object({
        id: v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(500)),
        view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
        search_id: v.optional(v.string()),
      }),
    )
    .output(VideoDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosCategories: t.procedure
    .input(v.partial(v.object({ language: LanguageSchema })))
    .output(CategoryDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosCollections: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(150)), 100),
        embed: v.optional(v.array(v.picklist(['share_code', 'share_url']))),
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
    .input(v.partial(v.object({ embed: v.literal('share_url') })))
    .output(FeaturedCollectionDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosCollectionsFeaturedId: t.procedure
    .input(v.object({ id: v.string(), embed: v.optional(v.literal('share_url')) }))
    .output(FeaturedCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosCollectionsFeaturedIdItems: t.procedure
    .input(
      v.object({
        id: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(150)), 100),
      }),
    )
    .output(VideoCollectionItemDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosCollectionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        embed: v.optional(v.array(v.picklist(['share_code', 'share_url']))),
        share_code: v.optional(v.string()),
      }),
    )
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VideosCollectionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.pipe(v.string(), v.description('The new name of the collection')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2VideosCollectionsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2VideosCollectionsIdItems: t.procedure
    .input(
      v.object({
        id: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(150)), 100),
        share_code: v.optional(v.string()),
        sort: v.optional(v.picklist(['newest', 'oldest']), 'oldest'),
      }),
    )
    .output(CollectionItemDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VideosCollectionsIdItems: t.procedure
    .input(
      v.object({
        id: v.string(),
        items: v.pipe(v.array(CollectionItemSchema), v.description('List of items')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2VideosCollectionsIdItems: t.procedure
    .input(v.object({ id: v.string(), item_id: v.optional(v.array(v.string())) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosLicenses: t.procedure
    .input(
      v.object({
        video_id: v.optional(v.pipe(v.string(), v.regex(/^[1-9]\d*$/))),
        license: v.optional(v.pipe(v.string(), v.regex(/^.+$/))),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
        sort: v.optional(v.picklist(['newest', 'oldest']), 'newest'),
        username: v.optional(v.string()),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        download_availability: v.optional(
          v.picklist(['all', 'downloadable', 'non_downloadable']),
          'all',
        ),
        team_history: v.optional(v.boolean(), false),
      }),
    )
    .output(DownloadHistoryDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VideosLicenses: t.procedure
    .input(
      v.object({
        subscription_id: v.optional(v.string()),
        size: v.optional(v.picklist(['web', 'sd', 'hd', '4k']), 'web'),
        search_id: v.optional(v.string()),
        videos: v.pipe(
          v.pipe(v.array(LicenseVideoSchema), v.maxLength(50)),
          v.description('Videos to license'),
        ),
      }),
    )
    .output(LicenseVideoResultDataListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VideosLicensesIdDownloads: t.procedure
    .input(
      v.object({
        id: v.string(),
        auth_cookie: v.optional(
          v.pipe(CookieSchema, v.description('(Deprecated)'), v.metadata({ deprecated: true })),
        ),
        show_modal: v.optional(
          v.pipe(v.boolean(), v.description('(Deprecated)'), v.metadata({ deprecated: true })),
        ),
        size: v.optional(
          v.pipe(v.picklist(['web', 'sd', 'hd', '4k']), v.description('Size of the video')),
        ),
        verification_code: v.optional(
          v.pipe(v.string(), v.description('(Deprecated)'), v.metadata({ deprecated: true })),
        ),
      }),
    )
    .output(UrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosSearch: t.procedure
    .input(
      v.object({
        added_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        added_date_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        added_date_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        aspect_ratio: v.optional(v.picklist(['4_3', '16_9', 'nonstandard'])),
        category: v.optional(v.string()),
        contributor: v.optional(v.array(v.string())),
        contributor_country: v.optional(v.array(v.string())),
        duration: v.optional(v.pipe(v.number(), v.integer())),
        duration_from: v.optional(v.pipe(v.number(), v.integer())),
        duration_to: v.optional(v.pipe(v.number(), v.integer())),
        fps: v.optional(v.number()),
        fps_from: v.optional(v.number()),
        fps_to: v.optional(v.number()),
        keyword_safe_search: v.optional(v.boolean(), true),
        language: v.optional(LanguageSchema),
        license: v.optional(
          v.array(v.optional(v.picklist(['commercial', 'editorial']), 'commercial')),
        ),
        model: v.optional(v.array(v.string())),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(500)), 20),
        people_age: v.optional(
          v.picklist([
            'infants',
            'children',
            'teenagers',
            '20s',
            '30s',
            '40s',
            '50s',
            '60s',
            'older',
          ]),
        ),
        people_ethnicity: v.optional(
          v.array(
            v.picklist([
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
          ),
        ),
        people_gender: v.optional(v.picklist(['male', 'female', 'both'])),
        people_number: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4))),
        people_model_released: v.optional(v.boolean()),
        query: v.optional(v.string()),
        resolution: v.optional(v.picklist(['4k', 'standard_definition', 'high_definition'])),
        safe: v.optional(v.boolean(), true),
        sort: v.optional(v.picklist(['newest', 'popular', 'relevance', 'random']), 'popular'),
        view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
      }),
    )
    .output(VideoSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosSearchSuggestions: t.procedure
    .input(
      v.object({
        query: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)), 10),
      }),
    )
    .output(SuggestionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosUpdated: t.procedure
    .input(
      v.object({
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        interval: v.optional(v.string(), '1 HOUR'),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2000)), 100),
        sort: v.optional(v.picklist(['newest', 'oldest']), 'newest'),
      }),
    )
    .output(UpdatedMediaDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosId: t.procedure
    .input(
      v.object({
        id: v.string(),
        language: v.optional(LanguageSchema),
        view: v.optional(v.picklist(['minimal', 'full']), 'full'),
        search_id: v.optional(v.string()),
      }),
    )
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosIdSimilar: t.procedure
    .input(
      v.object({
        id: v.string(),
        language: v.optional(LanguageSchema),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 20),
        view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
      }),
    )
    .output(VideoSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
