import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          render_speed_over: Schema.optionalKey(Schema.Number),
          band_id: Schema.optionalKey(Schema.String),
          band_name: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isMaxLength(20))),
          instrument_name: Schema.optionalKey(Schema.String),
          instrument_id: Schema.optionalKey(Schema.String),
          tempo: Schema.optionalKey(Schema.Number),
          tempo_to: Schema.optionalKey(Schema.Number),
          tempo_from: Schema.optionalKey(Schema.Number),
          name: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescriptorsListResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AiAudioInstruments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          name: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InstrumentsListResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AiAudioRenders: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(AudioRendersListResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AiAudioRenders: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAudioRendersRequestSchema))
    .output(Schema.toStandardSchemaV1(AudioRendersListResultsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Audio: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Array(Schema.String.check(Schema.isPattern(/^[1-9]\d*$/))).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(500),
          ),
          view: Schema.Literals(['minimal', 'full']).pipe(
            Schema.withDecodingDefault(Effect.succeed('minimal')),
          ),
          search_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AudioDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(150),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          embed: Schema.optionalKey(Schema.Array(Schema.Literals(['share_code', 'share_url']))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AudioCollections: t.procedure
    .input(Schema.toStandardSchemaV1(CollectionCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(CollectionCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioCollectionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          embed: Schema.optionalKey(Schema.Array(Schema.Literals(['share_code', 'share_url']))),
          share_code: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AudioCollectionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.String.annotate({ description: 'The new name of the collection' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AudioCollectionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioCollectionsIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(150),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          share_code: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['newest', 'oldest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('oldest')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionItemDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AudioCollectionsIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          items: Schema.Array(CollectionItemSchema).annotate({ description: 'List of items' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AudioCollectionsIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          item_id: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioGenres: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ language: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(GenreListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioInstruments: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ language: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(InstrumentListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioLicenses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          audio_id: Schema.optionalKey(Schema.String),
          license: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          sort: Schema.Literals(['newest', 'oldest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('newest')),
          ),
          username: Schema.optionalKey(Schema.String),
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          download_availability: Schema.Literals(['all', 'downloadable', 'non_downloadable']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          team_history: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DownloadHistoryDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AudioLicenses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          license: Schema.optionalKey(
            Schema.Literals([
              'audio_platform',
              'premier_music_basic',
              'premier_music_extended',
              'premier_music_pro',
              'premier_music_comp',
              'asset_all_music',
            ]),
          ),
          search_id: Schema.optionalKey(Schema.String),
          audio: Schema.Array(LicenseAudioSchema)
            .check(Schema.isMaxLength(50))
            .annotate({ description: 'List of audio tracks to license' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LicenseAudioResultDataListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AudioLicensesIdDownloads: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AudioUrlSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioMoods: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ language: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(MoodListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          artists: Schema.optionalKey(Schema.Array(Schema.String)),
          bpm: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          bpm_from: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          bpm_to: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          duration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          duration_from: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          duration_to: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          genre: Schema.optionalKey(Schema.Array(Schema.String)),
          is_instrumental: Schema.optionalKey(Schema.Boolean),
          instruments: Schema.optionalKey(Schema.Array(Schema.String)),
          moods: Schema.optionalKey(Schema.Array(Schema.String)),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          query: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Literals([
              'score',
              'ranking_all',
              'artist',
              'title',
              'bpm',
              'freshness',
              'duration',
            ]),
          ),
          sort_order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          vocal_description: Schema.optionalKey(Schema.String),
          view: Schema.Literals(['minimal', 'full']).pipe(
            Schema.withDecodingDefault(Effect.succeed('minimal')),
          ),
          fields: Schema.optionalKey(Schema.String),
          library: Schema.Literals(['shutterstock', 'premier']).pipe(
            Schema.withDecodingDefault(Effect.succeed('premier')),
          ),
          language: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AudioSearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          view: Schema.Literals(['minimal', 'full']).pipe(
            Schema.withDecodingDefault(Effect.succeed('full')),
          ),
          search_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AudioSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BulkSearchImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          added_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          added_date_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          aspect_ratio_min: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThan(0))),
          aspect_ratio_max: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThan(0))),
          aspect_ratio: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThan(0))),
          added_date_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          category: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          contributor: Schema.optionalKey(Schema.Array(Schema.String)),
          contributor_country: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Array(Schema.String)]),
          ),
          fields: Schema.optionalKey(Schema.String),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          height_from: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          height_to: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          image_type: Schema.optionalKey(
            Schema.Array(Schema.Literals(['photo', 'illustration', 'vector'])),
          ),
          keyword_safe_search: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          language: Schema.optionalKey(LanguageSchema),
          license: Schema.Array(
            Schema.Literals(['commercial', 'editorial', 'enhanced']).pipe(
              Schema.withDecodingDefault(Effect.succeed('commercial')),
            ),
          ),
          model: Schema.optionalKey(Schema.Array(Schema.String)),
          orientation: Schema.optionalKey(Schema.Literals(['horizontal', 'vertical'])),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(20),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          people_model_released: Schema.optionalKey(Schema.Boolean),
          people_age: Schema.optionalKey(
            Schema.Literals([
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
          people_ethnicity: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          people_gender: Schema.optionalKey(Schema.Literals(['male', 'female', 'both'])),
          people_number: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(4),
            ),
          ),
          region: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
                ),
              ),
            ]),
          ),
          safe: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          sort: Schema.Literals(['newest', 'popular', 'relevance', 'random']).pipe(
            Schema.withDecodingDefault(Effect.succeed('popular')),
          ),
          spellcheck_query: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          view: Schema.Literals(['minimal', 'full']).pipe(
            Schema.withDecodingDefault(Effect.succeed('minimal')),
          ),
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          width_from: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          width_to: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          body: BulkImageSearchRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkImageSearchResultsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CatalogCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          sort: Schema.Literals(['newest', 'oldest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('newest')),
          ),
          shared: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogCollectionDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CatalogCollections: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCatalogCollectionSchema))
    .output(Schema.toStandardSchemaV1(CatalogCollectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CatalogCollectionsCollectionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CatalogCollectionsCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.String,
          cover_asset: Schema.optionalKey(Schema.Struct({ id: Schema.String })),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100000, {
                expected: 'a string of at most 100000 characters',
              }),
            ),
          ),
          visibility: Schema.optionalKey(Schema.Literals(['private', 'public'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogCollectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CatalogCollectionsCollectionIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.String,
          items: Schema.Array(CreateCatalogCollectionItemSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(50),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogCollectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CatalogCollectionsCollectionIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.String,
          items: Schema.Array(RemoveCatalogCollectionItemSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(50),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogCollectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CatalogSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.Literals(['newest', 'oldest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('newest')),
          ),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          query: Schema.optionalKey(Schema.String),
          collection_id: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(50))
              .annotate({ jsonSchemaExamples: [['123456', '456789', '13579']] }),
          ),
          asset_type: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'image',
                'video',
                'audio',
                'elements',
                'editorial-image',
                'editorial-video',
              ]),
            ).annotate({ jsonSchemaExamples: [['image', 'editorial-image']] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogCollectionItemDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Contributors: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(ContributorProfileDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ContributorsContributorId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ contributor_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContributorProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ContributorsContributorIdCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contributor_id: Schema.String,
          sort: Schema.optionalKey(Schema.Literals(['newest', 'last_updated', 'item_count'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ContributorsContributorIdCollectionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ contributor_id: Schema.String, id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ContributorsContributorIdCollectionsIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contributor_id: Schema.String,
          id: Schema.String,
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          sort: Schema.optionalKey(Schema.Literals(['newest', 'oldest'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionItemDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CvImages: t.procedure
    .input(Schema.toStandardSchemaV1(ImageCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ComputerVisionImageCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CvKeywords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ asset_id: Schema.Union([Schema.String, Schema.String]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KeywordDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CvSimilarImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset_id: Schema.String,
          license: Schema.Array(Schema.Literals(['commercial', 'editorial'])).pipe(
            Schema.withDecodingDefault(Effect.succeed(['commercial'])),
          ),
          safe: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          language: Schema.optionalKey(LanguageSchema),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          view: Schema.Literals(['minimal', 'full']).pipe(
            Schema.withDecodingDefault(Effect.succeed('minimal')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImageSearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CvSimilarVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset_id: Schema.String,
          license: Schema.Array(Schema.Literals(['commercial', 'editorial'])).pipe(
            Schema.withDecodingDefault(Effect.succeed(['commercial'])),
          ),
          safe: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          language: Schema.optionalKey(LanguageSchema),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          view: Schema.Literals(['minimal', 'full']).pipe(
            Schema.withDecodingDefault(Effect.succeed('minimal')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoSearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialCategories: t.procedure
    .output(Schema.toStandardSchemaV1(EditorialCategoryResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesCategories: t.procedure
    .output(Schema.toStandardSchemaV1(EditorialImageCategoryResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesLicenses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          image_id: Schema.optionalKey(Schema.String),
          license: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          sort: Schema.Literals(['newest', 'oldest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('newest')),
          ),
          username: Schema.optionalKey(Schema.String),
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          download_availability: Schema.Literals(['all', 'downloadable', 'non_downloadable']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          team_history: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DownloadHistoryDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EditorialImagesLicenses: t.procedure
    .input(Schema.toStandardSchemaV1(LicenseEditorialContentRequestSchema))
    .output(Schema.toStandardSchemaV1(LicenseEditorialContentResultsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesLivefeeds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.String,
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EditorialImageLivefeedListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesLivefeedsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, country: Schema.String })))
    .output(Schema.toStandardSchemaV1(EditorialImageLivefeedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesLivefeedsIdItems: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, country: Schema.String })))
    .output(Schema.toStandardSchemaV1(EditorialImageContentDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['relevant', 'newest', 'oldest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('relevant')),
          ),
          category: Schema.optionalKey(Schema.String),
          country: Schema.String,
          supplier_code: Schema.optionalKey(Schema.Array(Schema.String)),
          date_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          date_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EditorialSearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesUpdated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['edit', 'addition']),
          date_updated_start: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          date_updated_end: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          date_taken_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          date_taken_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['newest', 'oldest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('newest')),
          ),
          supplier_code: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 5, {
                  expected: 'a string of at most 5 characters',
                }),
              ),
            ),
          ),
          country: Schema.String,
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(100),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(500))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EditorialUpdatedResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, country: Schema.String })))
    .output(Schema.toStandardSchemaV1(EditorialContentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EditorialLicenses: t.procedure
    .input(Schema.toStandardSchemaV1(LicenseEditorialContentRequestSchema))
    .output(Schema.toStandardSchemaV1(LicenseEditorialContentResultsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialLivefeeds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.String,
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EditorialLivefeedListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialLivefeedsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, country: Schema.String })))
    .output(Schema.toStandardSchemaV1(EditorialLivefeedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialLivefeedsIdItems: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, country: Schema.String })))
    .output(Schema.toStandardSchemaV1(EditorialContentDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['relevant', 'newest', 'oldest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('relevant')),
          ),
          category: Schema.optionalKey(Schema.String),
          country: Schema.String,
          supplier_code: Schema.optionalKey(Schema.Array(Schema.String)),
          date_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          date_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EditorialSearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialUpdated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['edit', 'addition']),
          date_updated_start: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          date_updated_end: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          date_taken_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          date_taken_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['newest', 'oldest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('newest')),
          ),
          supplier_code: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 5, {
                  expected: 'a string of at most 5 characters',
                }),
              ),
            ),
          ),
          country: Schema.String,
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(100),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(500))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EditorialUpdatedResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialVideosCategories: t.procedure
    .output(Schema.toStandardSchemaV1(EditorialVideoCategoryResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialVideosLicenses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          video_id: Schema.optionalKey(Schema.String),
          license: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          sort: Schema.Literals(['newest', 'oldest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('newest')),
          ),
          username: Schema.optionalKey(Schema.String),
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          download_availability: Schema.Literals(['all', 'downloadable', 'non_downloadable']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          team_history: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DownloadHistoryDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EditorialVideosLicenses: t.procedure
    .input(Schema.toStandardSchemaV1(LicenseEditorialVideoContentRequestSchema))
    .output(Schema.toStandardSchemaV1(LicenseEditorialContentResultsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialVideosSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['relevant', 'newest', 'oldest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('relevant')),
          ),
          category: Schema.optionalKey(Schema.String),
          country: Schema.String,
          supplier_code: Schema.optionalKey(Schema.Array(Schema.String)),
          date_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          date_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          resolution: Schema.optionalKey(
            Schema.Literals(['4k', 'high_definition', 'standard_definition']),
          ),
          fps: Schema.optionalKey(Schema.Number),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EditorialVideoSearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialVideosId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          country: Schema.String,
          search_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EditorialVideoContentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          country: Schema.String,
          search_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EditorialContentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Images: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Array(Schema.String).check(Schema.isMaxLength(500)),
          view: Schema.Literals(['minimal', 'full']).pipe(
            Schema.withDecodingDefault(Effect.succeed('minimal')),
          ),
          search_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImageDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Images: t.procedure
    .input(Schema.toStandardSchemaV1(ImageCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ImageCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ language: Schema.optionalKey(LanguageSchema) })),
    )
    .output(Schema.toStandardSchemaV1(CategoryDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          embed: Schema.optionalKey(Schema.Array(Schema.Literals(['share_code', 'share_url']))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(150),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ImagesCollections: t.procedure
    .input(Schema.toStandardSchemaV1(CollectionCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(CollectionCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesCollectionsFeatured: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          embed: Schema.optionalKey(Schema.Literal('share_url')),
          type: Schema.optionalKey(Schema.Array(Schema.Literals(['photo', 'editorial', 'vector']))),
          asset_hint: Schema.Literals(['1x', '2x']).pipe(
            Schema.withDecodingDefault(Effect.succeed('1x')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeaturedCollectionDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesCollectionsFeaturedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          embed: Schema.optionalKey(Schema.Literal('share_url')),
          asset_hint: Schema.Literals(['1x', '2x']).pipe(
            Schema.withDecodingDefault(Effect.succeed('1x')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeaturedCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesCollectionsFeaturedIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(150),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionItemDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesCollectionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          embed: Schema.optionalKey(Schema.Array(Schema.Literals(['share_code', 'share_url']))),
          share_code: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ImagesCollectionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.String.annotate({ description: 'The new name of the collection' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ImagesCollectionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesCollectionsIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(150),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          share_code: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['newest', 'oldest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('oldest')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionItemDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ImagesCollectionsIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          items: Schema.Array(CollectionItemSchema).annotate({ description: 'List of items' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ImagesCollectionsIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          item_id: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesLicenses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          image_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[1-9]\d*$/))),
          license: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^.+$/))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          sort: Schema.Literals(['newest', 'oldest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('newest')),
          ),
          username: Schema.optionalKey(Schema.String),
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          download_availability: Schema.Literals(['all', 'downloadable', 'non_downloadable']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          team_history: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DownloadHistoryDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ImagesLicenses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.Literals(['eps', 'jpg'])),
          size: Schema.Literals(['small', 'medium', 'huge', 'vector', 'custom']).pipe(
            Schema.withDecodingDefault(Effect.succeed('huge')),
          ),
          search_id: Schema.optionalKey(Schema.String),
          images: Schema.Array(Schema.Union([LicenseImageSchema, LicenseImageVectorSchema]))
            .check(Schema.isMaxLength(50))
            .annotate({ description: 'Images to create licenses for' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LicenseImageResultDataListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ImagesLicensesIdDownloads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          auth_cookie: Schema.optionalKey(
            CookieSchema.annotate({ description: '(Deprecated)', jsonSchemaDeprecated: true }),
          ),
          show_modal: Schema.optionalKey(
            Schema.Boolean.annotate({ description: '(Deprecated)', jsonSchemaDeprecated: true }),
          ),
          size: Schema.optionalKey(
            Schema.Literals(['small', 'medium', 'huge', 'supersize', 'vector']).annotate({
              description: 'Size of the image',
            }),
          ),
          verification_code: Schema.optionalKey(
            Schema.String.annotate({ description: '(Deprecated)', jsonSchemaDeprecated: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UrlSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesRecommendations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Array(Schema.String),
          max_items: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          safe: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RecommendationDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          added_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          added_date_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          aspect_ratio_min: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThan(0))),
          aspect_ratio_max: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThan(0))),
          aspect_ratio: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThan(0))),
          ai_search: Schema.optionalKey(Schema.Boolean),
          ai_labels_limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          ai_industry: Schema.optionalKey(
            Schema.Literals(['automotive', 'cpg', 'finance', 'healthcare', 'retail', 'technology']),
          ),
          ai_objective: Schema.optionalKey(
            Schema.Literals(['awareness', 'traffic', 'conversions']),
          ),
          added_date_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          category: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          contributor: Schema.optionalKey(Schema.Array(Schema.String)),
          contributor_country: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Array(Schema.String)]),
          ),
          fields: Schema.optionalKey(Schema.String),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          height_from: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          height_to: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          image_type: Schema.optionalKey(
            Schema.Array(Schema.Literals(['photo', 'illustration', 'vector'])),
          ),
          keyword_safe_search: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          language: Schema.optionalKey(LanguageSchema),
          license: Schema.Array(
            Schema.Literals(['commercial', 'editorial', 'enhanced']).pipe(
              Schema.withDecodingDefault(Effect.succeed('commercial')),
            ),
          ),
          model: Schema.optionalKey(Schema.Array(Schema.String)),
          orientation: Schema.optionalKey(Schema.Literals(['horizontal', 'vertical'])),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          people_model_released: Schema.optionalKey(Schema.Boolean),
          people_age: Schema.optionalKey(
            Schema.Literals([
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
          people_ethnicity: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          people_gender: Schema.optionalKey(Schema.Literals(['male', 'female', 'both'])),
          people_number: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(4),
            ),
          ),
          query: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
                ),
              ),
            ]),
          ),
          safe: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          sort: Schema.Literals(['newest', 'popular', 'relevance', 'random']).pipe(
            Schema.withDecodingDefault(Effect.succeed('popular')),
          ),
          spellcheck_query: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          view: Schema.Literals(['minimal', 'full']).pipe(
            Schema.withDecodingDefault(Effect.succeed('minimal')),
          ),
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          width_from: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          width_to: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImageSearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesSearchSuggestions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(25),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuggestionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ImagesSearchSuggestions: t.procedure
    .input(Schema.toStandardSchemaV1(SearchEntitiesRequestSchema))
    .output(Schema.toStandardSchemaV1(SearchEntitiesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesUpdated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.Array(Schema.Literals(['addition', 'deletion', 'edit']))),
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          interval: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1 HOUR'))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.Literals(['newest', 'oldest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('newest')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatedMediaDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          language: Schema.optionalKey(LanguageSchema),
          view: Schema.Literals(['minimal', 'full']).pipe(
            Schema.withDecodingDefault(Effect.succeed('full')),
          ),
          search_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesIdSimilar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^([1-9]\d*)|(U[a-zA-Z0-9]+)$/)),
          language: Schema.optionalKey(LanguageSchema),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          view: Schema.Literals(['minimal', 'full']).pipe(
            Schema.withDecodingDefault(Effect.succeed('minimal')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImageSearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OauthAccessToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.String.annotate({
            description: 'Client ID (Consumer Key) of your application',
          }),
          client_secret: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Client Secret (Consumer Secret) of your application',
            }),
          ),
          code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Response code from the /oauth/authorize flow; required if grant_type=authorization_code',
            }),
          ),
          expires: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Whether or not the token expires, expiring tokens come with a refresh_token to renew the access_token',
          }),
          grant_type: Schema.Literals([
            'authorization_code',
            'client_credentials',
            'refresh_token',
          ]).annotate({
            description:
              'Grant type: authorization_code generates user tokens, client_credentials generates short-lived client grants',
          }),
          realm: Schema.Literals(['customer', 'contributor'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('customer')))
            .annotate({ description: "User type to be authorized (usually 'customer')" }),
          refresh_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Pass this along with grant_type=refresh_token to get a fresh access token',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OauthAccessTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthAuthorize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.String,
          realm: Schema.Literals(['customer', 'contributor']).pipe(
            Schema.withDecodingDefault(Effect.succeed('customer')),
          ),
          redirect_uri: Schema.String,
          response_type: Schema.Literal('code'),
          scope: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('user.view'))),
          state: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Sfx: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Array(Schema.String).check(Schema.isMaxLength(500)),
          view: Schema.Literals(['minimal', 'full']).pipe(
            Schema.withDecodingDefault(Effect.succeed('minimal')),
          ),
          language: Schema.optionalKey(LanguageSchema),
          library: Schema.optionalKey(Schema.Literals(['shutterstock', 'premier', 'premiumbeat'])),
          search_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SFXDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SfxLicenses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sfx_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[1-9]\d*$/))),
          license: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^.+$/))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          sort: Schema.Literals(['newest', 'oldest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('newest')),
          ),
          username: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^.+$/))),
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          license_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^.+$/))),
          download_availability: Schema.Literals(['all', 'downloadable', 'non_downloadable']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          team_history: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DownloadHistoryDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SfxLicenses: t.procedure
    .input(Schema.toStandardSchemaV1(LicenseSFXRequestSchema))
    .output(Schema.toStandardSchemaV1(LicenseSFXResultDataListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SfxLicensesIdDownloads: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SfxUrlSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SfxSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          added_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          added_date_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          added_date_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          duration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          duration_from: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          duration_to: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          query: Schema.optionalKey(Schema.String),
          safe: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          sort: Schema.Literals(['popular', 'newest', 'relevance', 'random', 'oldest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('popular')),
          ),
          view: Schema.Literals(['minimal', 'full']).pipe(
            Schema.withDecodingDefault(Effect.succeed('minimal')),
          ),
          language: Schema.optionalKey(LanguageSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SFXSearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SfxId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          language: Schema.optionalKey(LanguageSchema),
          view: Schema.Literals(['minimal', 'full']).pipe(
            Schema.withDecodingDefault(Effect.succeed('minimal')),
          ),
          library: Schema.optionalKey(Schema.Literals(['shutterstock', 'premier', 'premiumbeat'])),
          search_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SFXSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Test: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('ok'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TestEchoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TestValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          tag: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TestValidateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2User: t.procedure.output(Schema.toStandardSchemaV1(UserDetailsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserAccessToken: t.procedure
    .output(Schema.toStandardSchemaV1(AccessTokenDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserSubscriptions: t.procedure
    .output(Schema.toStandardSchemaV1(SubscriptionDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Videos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(500)),
          view: Schema.Literals(['minimal', 'full']).pipe(
            Schema.withDecodingDefault(Effect.succeed('minimal')),
          ),
          search_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ language: Schema.optionalKey(LanguageSchema) })),
    )
    .output(Schema.toStandardSchemaV1(CategoryDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(150),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          embed: Schema.optionalKey(Schema.Array(Schema.Literals(['share_code', 'share_url']))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VideosCollections: t.procedure
    .input(Schema.toStandardSchemaV1(CollectionCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(CollectionCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosCollectionsFeatured: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ embed: Schema.optionalKey(Schema.Literal('share_url')) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeaturedCollectionDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosCollectionsFeaturedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          embed: Schema.optionalKey(Schema.Literal('share_url')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeaturedCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosCollectionsFeaturedIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(150),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoCollectionItemDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosCollectionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          embed: Schema.optionalKey(Schema.Array(Schema.Literals(['share_code', 'share_url']))),
          share_code: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VideosCollectionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.String.annotate({ description: 'The new name of the collection' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2VideosCollectionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosCollectionsIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(150),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          share_code: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['newest', 'oldest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('oldest')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionItemDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VideosCollectionsIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          items: Schema.Array(CollectionItemSchema).annotate({ description: 'List of items' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2VideosCollectionsIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          item_id: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosLicenses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          video_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[1-9]\d*$/))),
          license: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^.+$/))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          sort: Schema.Literals(['newest', 'oldest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('newest')),
          ),
          username: Schema.optionalKey(Schema.String),
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          download_availability: Schema.Literals(['all', 'downloadable', 'non_downloadable']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          team_history: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DownloadHistoryDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VideosLicenses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.optionalKey(Schema.String),
          size: Schema.Literals(['web', 'sd', 'hd', '4k']).pipe(
            Schema.withDecodingDefault(Effect.succeed('web')),
          ),
          search_id: Schema.optionalKey(Schema.String),
          videos: Schema.Array(LicenseVideoSchema)
            .check(Schema.isMaxLength(50))
            .annotate({ description: 'Videos to license' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LicenseVideoResultDataListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VideosLicensesIdDownloads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          auth_cookie: Schema.optionalKey(
            CookieSchema.annotate({ description: '(Deprecated)', jsonSchemaDeprecated: true }),
          ),
          show_modal: Schema.optionalKey(
            Schema.Boolean.annotate({ description: '(Deprecated)', jsonSchemaDeprecated: true }),
          ),
          size: Schema.optionalKey(
            Schema.Literals(['web', 'sd', 'hd', '4k']).annotate({
              description: 'Size of the video',
            }),
          ),
          verification_code: Schema.optionalKey(
            Schema.String.annotate({ description: '(Deprecated)', jsonSchemaDeprecated: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UrlSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          added_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          added_date_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          added_date_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          aspect_ratio: Schema.optionalKey(Schema.Literals(['4_3', '16_9', 'nonstandard'])),
          category: Schema.optionalKey(Schema.String),
          contributor: Schema.optionalKey(Schema.Array(Schema.String)),
          contributor_country: Schema.optionalKey(Schema.Array(Schema.String)),
          duration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          duration_from: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          duration_to: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          fps: Schema.optionalKey(Schema.Number),
          fps_from: Schema.optionalKey(Schema.Number),
          fps_to: Schema.optionalKey(Schema.Number),
          keyword_safe_search: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          language: Schema.optionalKey(LanguageSchema),
          license: Schema.Array(
            Schema.Literals(['commercial', 'editorial']).pipe(
              Schema.withDecodingDefault(Effect.succeed('commercial')),
            ),
          ),
          model: Schema.optionalKey(Schema.Array(Schema.String)),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          people_age: Schema.optionalKey(
            Schema.Literals([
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
          people_ethnicity: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          people_gender: Schema.optionalKey(Schema.Literals(['male', 'female', 'both'])),
          people_number: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(4),
            ),
          ),
          people_model_released: Schema.optionalKey(Schema.Boolean),
          query: Schema.optionalKey(Schema.String),
          resolution: Schema.optionalKey(
            Schema.Literals(['4k', 'standard_definition', 'high_definition']),
          ),
          safe: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          sort: Schema.Literals(['newest', 'popular', 'relevance', 'random']).pipe(
            Schema.withDecodingDefault(Effect.succeed('popular')),
          ),
          view: Schema.Literals(['minimal', 'full']).pipe(
            Schema.withDecodingDefault(Effect.succeed('minimal')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoSearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosSearchSuggestions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(25),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuggestionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosUpdated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          interval: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1 HOUR'))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.Literals(['newest', 'oldest']).pipe(
            Schema.withDecodingDefault(Effect.succeed('newest')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatedMediaDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          language: Schema.optionalKey(LanguageSchema),
          view: Schema.Literals(['minimal', 'full']).pipe(
            Schema.withDecodingDefault(Effect.succeed('full')),
          ),
          search_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosIdSimilar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          language: Schema.optionalKey(LanguageSchema),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          view: Schema.Literals(['minimal', 'full']).pipe(
            Schema.withDecodingDefault(Effect.succeed('minimal')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoSearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
