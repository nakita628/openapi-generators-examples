import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccessTokenDetailsSchema,
  AudioDataListSchema,
  AudioRendersListResultsSchema,
  AudioSchema,
  AudioSearchResultsSchema,
  AudioUrlSchema,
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

export const getV2AiAudioDescriptors = os
  .route({
    method: 'GET',
    path: '/v2/ai/audio/descriptors',
    tags: ['custom_music'],
    summary: 'List computer audio descriptors',
    description:
      'This endpoint lists the descriptors that you can use in the audio regions in an audio render.',
  })
  .input(
    type({
      'render_speed_over?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'band_id?': type('string'),
      'band_name?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] <= 20')),
      ),
      'instrument_name?': type('string'),
      'instrument_id?': type('string'),
      'tempo?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'tempo_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'tempo_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'name?': type('string'),
      'tag?': type('string'),
    }),
  )
  .output(DescriptorsListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AiAudioInstruments = os
  .route({
    method: 'GET',
    path: '/v2/ai/audio/instruments',
    tags: ['custom_music'],
    summary: 'List computer audio instruments',
    description:
      'This endpoint lists the instruments that you can include in computer audio. If you specify more than one search parameter, the API uses an AND condition.',
  })
  .input(
    type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'name?': type('string'),
      'tag?': type('string'),
    }),
  )
  .output(InstrumentsListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AiAudioRenders = os
  .route({
    method: 'GET',
    path: '/v2/ai/audio/renders',
    tags: ['custom_music'],
    summary: 'Get details about audio renders',
    description:
      'This endpoint shows the status of one or more audio renders, including download links for completed audio.',
  })
  .input(
    type({
      id: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(AudioRendersListResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2AiAudioRenders = os
  .route({
    method: 'POST',
    path: '/v2/ai/audio/renders',
    tags: ['custom_music'],
    summary: 'Create rendered audio',
    description:
      'This endpoint creates rendered audio from timeline data. It returns a render ID that you can use to download the finished audio when it is ready. The render ID is valid for up to 48 hours.',
  })
  .input(CreateAudioRendersRequestSchema)
  .output(AudioRendersListResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Audio = os
  .route({
    method: 'GET',
    path: '/v2/audio',
    tags: ['audio'],
    summary: 'List audio tracks',
    description:
      'This endpoint lists information about one or more audio tracks, including the description and publication date.',
  })
  .input(
    type({
      id: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(type('string').and(/^[1-9]\d*$/)).array()).and(type('1 <= unknown[] <= 500')),
      ),
      'view?': type("'minimal' | 'full'"),
      'search_id?': type('string'),
    }),
  )
  .output(AudioDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AudioCollections = os
  .route({
    method: 'GET',
    path: '/v2/audio/collections',
    tags: ['audio'],
    summary: 'List audio collections',
    description: 'This endpoint lists your collections of audio tracks and their basic attributes.',
  })
  .input(
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 150'),
      'embed?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'share_code' | 'share_url'").array(),
      ),
    }),
  )
  .output(CollectionDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2AudioCollections = os
  .route({
    method: 'POST',
    path: '/v2/audio/collections',
    tags: ['audio'],
    summary: 'Create audio collections',
    description:
      'This endpoint creates one or more collections (soundboxes). To add tracks, use `POST /v2/audio/collections/{id}/items`.',
    successStatus: 201,
    successDescription: 'Successfully created audio collection',
  })
  .input(CollectionCreateRequestSchema)
  .output(CollectionCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AudioCollectionsId = os
  .route({
    method: 'GET',
    path: '/v2/audio/collections/{id}',
    tags: ['audio'],
    summary: 'Get the details of audio collections',
    description:
      'This endpoint gets more detailed information about a collection, including the number of items in it and when it was last updated. To get the tracks in collections, use `GET /v2/audio/collections/{id}/items`.',
  })
  .input(
    type({
      id: type('string'),
      'embed?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'share_code' | 'share_url'").array(),
      ),
      'share_code?': type('string'),
    }),
  )
  .output(CollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2AudioCollectionsId = os
  .route({
    method: 'POST',
    path: '/v2/audio/collections/{id}',
    tags: ['audio'],
    summary: 'Rename audio collections',
    description: 'This endpoint sets a new name for a collection.',
    successStatus: 204,
    successDescription: 'Successfully updated collection',
  })
  .input(
    type({ id: type('string'), name: type('string').describe('The new name of the collection') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2AudioCollectionsId = os
  .route({
    method: 'DELETE',
    path: '/v2/audio/collections/{id}',
    tags: ['audio'],
    summary: 'Delete audio collections',
    description: 'This endpoint deletes a collection.',
    successStatus: 204,
    successDescription: 'Successfully deleted collection',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AudioCollectionsIdItems = os
  .route({
    method: 'GET',
    path: '/v2/audio/collections/{id}/items',
    tags: ['audio'],
    summary: 'Get the contents of audio collections',
    description:
      'This endpoint lists the IDs of tracks in a collection and the date that each was added.',
  })
  .input(
    type({
      id: type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 150'),
      'share_code?': type('string'),
      'sort?': type("'newest' | 'oldest'"),
    }),
  )
  .output(CollectionItemDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2AudioCollectionsIdItems = os
  .route({
    method: 'POST',
    path: '/v2/audio/collections/{id}/items',
    tags: ['audio'],
    summary: 'Add audio tracks to collections',
    description: 'This endpoint adds one or more tracks to a collection by track IDs.',
    successStatus: 204,
    successDescription: 'Successfully added collection items',
  })
  .input(
    type({
      id: type('string'),
      items: type(CollectionItemSchema).array().describe('List of items'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2AudioCollectionsIdItems = os
  .route({
    method: 'DELETE',
    path: '/v2/audio/collections/{id}/items',
    tags: ['audio'],
    summary: 'Remove audio tracks from collections',
    description: 'This endpoint removes one or more tracks from a collection.',
    successStatus: 204,
    successDescription: 'Successfully removed collection items',
  })
  .input(
    type({
      id: type('string'),
      'item_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AudioGenres = os
  .route({
    method: 'GET',
    path: '/v2/audio/genres',
    tags: ['audio'],
    summary: 'List audio genres',
    description: 'This endpoint returns a list of all audio genres.',
  })
  .input(type({ 'language?': type('string') }))
  .output(GenreListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AudioInstruments = os
  .route({
    method: 'GET',
    path: '/v2/audio/instruments',
    tags: ['audio'],
    summary: 'List audio instruments',
    description: 'This endpoint returns a list of all audio instruments.',
  })
  .input(type({ 'language?': type('string') }))
  .output(InstrumentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AudioLicenses = os
  .route({
    method: 'GET',
    path: '/v2/audio/licenses',
    tags: ['audio'],
    summary: 'List audio licenses',
    description:
      'This endpoint lists existing licenses. You can filter the results according to the track ID to see if you have an existing license for a specific track.',
  })
  .input(
    type({
      'audio_id?': type('string'),
      'license?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 200'),
      'sort?': type("'newest' | 'oldest'"),
      'username?': type('string'),
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'download_availability?': type("'all' | 'downloadable' | 'non_downloadable'"),
      'team_history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DownloadHistoryDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2AudioLicenses = os
  .route({
    method: 'POST',
    path: '/v2/audio/licenses',
    tags: ['audio'],
    summary: 'License audio tracks',
    description:
      'This endpoint gets licenses for one or more tracks. The download links in the response are valid for 8 hours.',
  })
  .input(
    type({
      'license?': type(
        "'audio_platform' | 'premier_music_basic' | 'premier_music_extended' | 'premier_music_pro' | 'premier_music_comp' | 'asset_all_music'",
      ),
      'search_id?': type('string'),
      audio: type(type(LicenseAudioSchema).array())
        .and(type('unknown[] <= 50'))
        .describe('List of audio tracks to license'),
    }),
  )
  .output(LicenseAudioResultDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2AudioLicensesIdDownloads = os
  .route({
    method: 'POST',
    path: '/v2/audio/licenses/{id}/downloads',
    tags: ['audio'],
    summary: 'Download audio tracks',
    description:
      'This endpoint redownloads tracks that you have already received a license for. The download links in the response are valid for 8 hours.',
  })
  .input(type({ id: type('string') }))
  .output(AudioUrlSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AudioMoods = os
  .route({
    method: 'GET',
    path: '/v2/audio/moods',
    tags: ['audio'],
    summary: 'List audio moods',
    description: 'This endpoint returns a list of all audio moods.',
  })
  .input(type({ 'language?': type('string') }))
  .output(MoodListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AudioSearch = os
  .route({
    method: 'GET',
    path: '/v2/audio/search',
    tags: ['audio'],
    summary: 'Search for tracks',
    description:
      'This endpoint searches for tracks. If you specify more than one search parameter, the API uses an AND condition. Array parameters can be specified multiple times; in this case, the API uses an AND or an OR condition with those values, depending on the parameter.',
  })
  .input(
    type({
      'artists?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'bpm?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'bpm_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'bpm_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'duration?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'duration_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'duration_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'genre?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'is_instrumental?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'instruments?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'moods?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
      'query?': type('string'),
      'sort?': type(
        "'score' | 'ranking_all' | 'artist' | 'title' | 'bpm' | 'freshness' | 'duration'",
      ),
      'sort_order?': type("'asc' | 'desc'"),
      'vocal_description?': type('string'),
      'view?': type("'minimal' | 'full'"),
      'fields?': type('string'),
      'library?': type("'shutterstock' | 'premier'"),
      'language?': type('string'),
    }),
  )
  .output(AudioSearchResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AudioId = os
  .route({
    method: 'GET',
    path: '/v2/audio/{id}',
    tags: ['audio'],
    summary: 'Get details about audio tracks',
    description:
      'This endpoint shows information about a track, including its genres, instruments, and other attributes.',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'view?': type("'minimal' | 'full'"),
      'search_id?': type('string'),
    }),
  )
  .output(AudioSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2BulkSearchImages = os
  .route({
    method: 'POST',
    path: '/v2/bulk_search/images',
    tags: ['images'],
    summary: 'Run multiple image searches',
    description:
      'This endpoint runs up to 5 image searches in a single request and returns up to 20 results per search. You can provide global search parameters in the query parameters and override them for each search in the body parameter. The query and body parameters are the same as in the `GET /v2/images/search` endpoint.',
  })
  .input(
    type({
      'added_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'added_date_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'aspect_ratio_min?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number > 0'),
      'aspect_ratio_max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number > 0'),
      'aspect_ratio?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number > 0'),
      'added_date_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'category?': type('string'),
      'color?': type('string'),
      'contributor?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'contributor_country?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'fields?': type('string'),
      'height?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'height_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'height_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'image_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'photo' | 'illustration' | 'vector'").array(),
      ),
      'keyword_safe_search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'language?': LanguageSchema,
      'license?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'commercial' | 'editorial' | 'enhanced'").array(),
      ),
      'model?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'orientation?': type("'horizontal' | 'vertical'"),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 20'),
      'people_model_released?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'people_age?': type(
        "'infants' | 'children' | 'teenagers' | '20s' | '30s' | '40s' | '50s' | '60s' | 'older'",
      ),
      'people_ethnicity?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'people_gender?': type("'male' | 'female' | 'both'"),
      'people_number?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 4'),
      'region?': type('string | string.ip.v4'),
      'safe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': type("'newest' | 'popular' | 'relevance' | 'random'"),
      'spellcheck_query?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'view?': type("'minimal' | 'full'"),
      'width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'width_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'width_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(BulkImageSearchResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CatalogCollections = os
  .route({
    method: 'GET',
    path: '/v2/catalog/collections',
    tags: ['catalog'],
    summary: 'List catalog collections',
    description: 'This endpoint returns a list of catalog collections.',
  })
  .input(
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2 & number.integer <= 50'),
      'sort?': type("'newest' | 'oldest'"),
      'shared?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(CatalogCollectionDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2CatalogCollections = os
  .route({
    method: 'POST',
    path: '/v2/catalog/collections',
    tags: ['catalog'],
    summary: 'Create catalog collections',
    description:
      'This endpoint creates a catalog collection and optionally adds assets. To add assets to the collection later, use `PATCH /v2/catalog/collections/{collection_id}/items`.',
    successStatus: 201,
  })
  .input(CreateCatalogCollectionSchema)
  .output(CatalogCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2CatalogCollectionsCollectionId = os
  .route({
    method: 'DELETE',
    path: '/v2/catalog/collections/{collection_id}',
    tags: ['catalog'],
    summary: 'Delete catalog collections',
    description:
      "This endpoint deletes a catalog collection. It does not remove the assets from the user's account's catalog.",
    successStatus: 204,
  })
  .input(type({ collection_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2CatalogCollectionsCollectionId = os
  .route({
    method: 'PATCH',
    path: '/v2/catalog/collections/{collection_id}',
    tags: ['catalog'],
    summary: 'Update collection metadata',
    description: 'This endpoint updates the metadata of a catalog collection.',
  })
  .input(
    type({
      collection_id: type('string'),
      'cover_asset?': type({ id: 'string' }),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
        ),
      'visibility?': type("'private' | 'public'"),
    }),
  )
  .output(CatalogCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2CatalogCollectionsCollectionIdItems = os
  .route({
    method: 'POST',
    path: '/v2/catalog/collections/{collection_id}/items',
    tags: ['catalog'],
    summary: 'Add items to catalog collections',
    description:
      "This endpoint adds assets to a catalog collection. It also automatically adds the assets to the user's account's catalog.",
  })
  .input(
    type({
      collection_id: type('string'),
      items: type(type(CreateCatalogCollectionItemSchema).array()).and(
        type('1 <= unknown[] <= 50'),
      ),
    }),
  )
  .output(CatalogCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2CatalogCollectionsCollectionIdItems = os
  .route({
    method: 'DELETE',
    path: '/v2/catalog/collections/{collection_id}/items',
    tags: ['catalog'],
    summary: 'Remove items from catalog collection',
    description:
      "This endpoint removes assets from a catalog collection. It does not remove the assets from the user's account's catalog.",
  })
  .input(
    type({
      collection_id: type('string'),
      items: type(type(RemoveCatalogCollectionItemSchema).array()).and(
        type('1 <= unknown[] <= 50'),
      ),
    }),
  )
  .output(CatalogCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CatalogSearch = os
  .route({
    method: 'GET',
    path: '/v2/catalog/search',
    tags: ['catalog'],
    summary: 'Search catalogs for assets',
    description:
      "This endpoint searches for assets in the account's catalog. If you specify more than one search parameter, the API uses an AND condition. Array parameters can be specified multiple times; in this case, the API uses an AND or an OR condition with those values, depending on the parameter. You can also filter search terms out in the `query` parameter by prefixing the term with NOT.",
  })
  .input(
    type({
      'sort?': type("'newest' | 'oldest'"),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
      'query?': type('string'),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] <= 50')),
      ),
      'asset_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'image' | 'video' | 'audio' | 'elements' | 'editorial-image' | 'editorial-video'",
        ).array(),
      ),
    }),
  )
  .output(CatalogCollectionItemDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Contributors = os
  .route({
    method: 'GET',
    path: '/v2/contributors',
    tags: ['contributors'],
    summary: 'Get details about multiple contributors',
    description:
      'This endpoint lists information about one or more contributors, including contributor type, equipment they use and other attributes.',
  })
  .input(
    type({
      id: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(ContributorProfileDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ContributorsContributorId = os
  .route({
    method: 'GET',
    path: '/v2/contributors/{contributor_id}',
    tags: ['contributors'],
    summary: 'Get details about a single contributor',
    description:
      'This endpoint shows information about a single contributor, including contributor type, equipment they use, and other attributes.',
  })
  .input(type({ contributor_id: type('string') }))
  .output(ContributorProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ContributorsContributorIdCollections = os
  .route({
    method: 'GET',
    path: '/v2/contributors/{contributor_id}/collections',
    tags: ['contributors'],
    summary: "List contributors' collections",
    description: 'This endpoint lists collections based on contributor ID.',
  })
  .input(
    type({
      contributor_id: type('string'),
      'sort?': type("'newest' | 'last_updated' | 'item_count'"),
    }),
  )
  .output(CollectionDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ContributorsContributorIdCollectionsId = os
  .route({
    method: 'GET',
    path: '/v2/contributors/{contributor_id}/collections/{id}',
    tags: ['contributors'],
    summary: "Get details about contributors' collections",
    description:
      "This endpoint gets more detailed information about a contributor's collection, including its cover image, timestamps for its creation, and most recent update. To get the items in collections, use GET /v2/contributors/{contributor_id}/collections/{id}/items.",
  })
  .input(type({ contributor_id: type('string'), id: type('string') }))
  .output(CollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ContributorsContributorIdCollectionsIdItems = os
  .route({
    method: 'GET',
    path: '/v2/contributors/{contributor_id}/collections/{id}/items',
    tags: ['contributors'],
    summary: "Get the items in contributors' collections",
    description:
      "This endpoint lists the IDs of items in a contributor's collection and the date that each was added.",
  })
  .input(
    type({
      contributor_id: type('string'),
      id: type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'sort?': type("'newest' | 'oldest'"),
    }),
  )
  .output(CollectionItemDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2CvImages = os
  .route({
    method: 'POST',
    path: '/v2/cv/images',
    tags: ['computer_vision'],
    summary: 'Upload images',
    description:
      'This endpoint uploads an image for reverse image or video search. Images must be in JPEG or PNG format. To get the search results, pass the upload ID that this endpoint returns to the GET /v2/cv/similar/images or GET /v2/cv/similar/videos endpoints. Contact us for access to this endpoint.',
    successStatus: 201,
  })
  .input(ImageCreateRequestSchema)
  .output(ComputerVisionImageCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CvKeywords = os
  .route({
    method: 'GET',
    path: '/v2/cv/keywords',
    tags: ['computer_vision'],
    summary: 'List suggested keywords',
    description:
      'This endpoint returns a list of suggested keywords for a media item that you specify or upload.',
  })
  .input(type({ asset_id: type('string | string') }))
  .output(KeywordDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CvSimilarImages = os
  .route({
    method: 'GET',
    path: '/v2/cv/similar/images',
    tags: ['computer_vision'],
    summary: 'List similar images',
    description:
      'This endpoint returns images that are visually similar to an image that you specify or upload.',
  })
  .input(
    type({
      asset_id: type('string'),
      'license?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'commercial' | 'editorial'").array(),
      ),
      'safe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'language?': LanguageSchema,
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'view?': type("'minimal' | 'full'"),
    }),
  )
  .output(ImageSearchResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CvSimilarVideos = os
  .route({
    method: 'GET',
    path: '/v2/cv/similar/videos',
    tags: ['computer_vision'],
    summary: 'List similar videos',
    description:
      'This endpoint returns videos that are visually similar to an image that you specify or upload.',
  })
  .input(
    type({
      asset_id: type('string'),
      'license?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'commercial' | 'editorial'").array(),
      ),
      'safe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'language?': LanguageSchema,
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'view?': type("'minimal' | 'full'"),
    }),
  )
  .output(VideoSearchResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EditorialCategories = os
  .route({
    method: 'GET',
    path: '/v2/editorial/categories',
    tags: ['editorial_images'],
    summary: '(Deprecated) List editorial categories',
    description:
      'Deprecated; use `GET /v2/editorial/images/categories` instead. This endpoint lists the categories that editorial images can belong to, which are separate from the categories that other types of assets can belong to.',
    deprecated: true,
  })
  .output(EditorialCategoryResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EditorialImagesCategories = os
  .route({
    method: 'GET',
    path: '/v2/editorial/images/categories',
    tags: ['editorial_images'],
    summary: 'List editorial categories',
    description:
      'This endpoint lists the categories that editorial images can belong to, which are separate from the categories that other types of assets can belong to.',
  })
  .output(EditorialImageCategoryResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EditorialImagesLicenses = os
  .route({
    method: 'GET',
    path: '/v2/editorial/images/licenses',
    tags: ['editorial_images'],
    summary: 'List editorial image licenses',
    description: 'This endpoint lists existing editorial image licenses.',
  })
  .input(
    type({
      'image_id?': type('string'),
      'license?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 200'),
      'sort?': type("'newest' | 'oldest'"),
      'username?': type('string'),
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'download_availability?': type("'all' | 'downloadable' | 'non_downloadable'"),
      'team_history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DownloadHistoryDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2EditorialImagesLicenses = os
  .route({
    method: 'POST',
    path: '/v2/editorial/images/licenses',
    tags: ['editorial_images'],
    summary: 'License editorial content',
    description:
      'This endpoint gets licenses for one or more editorial images. You must specify the country and one or more editorial images to license. The download links in the response are valid for 8 hours.',
  })
  .input(LicenseEditorialContentRequestSchema)
  .output(LicenseEditorialContentResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EditorialImagesLivefeeds = os
  .route({
    method: 'GET',
    path: '/v2/editorial/images/livefeeds',
    tags: ['editorial_images'],
    summary: 'Get editorial livefeed list',
  })
  .input(
    type({
      country: type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
    }),
  )
  .output(EditorialImageLivefeedListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EditorialImagesLivefeedsId = os
  .route({
    method: 'GET',
    path: '/v2/editorial/images/livefeeds/{id}',
    tags: ['editorial_images'],
    summary: 'Get editorial livefeed',
  })
  .input(type({ id: type('string'), country: type('string') }))
  .output(EditorialImageLivefeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EditorialImagesLivefeedsIdItems = os
  .route({
    method: 'GET',
    path: '/v2/editorial/images/livefeeds/{id}/items',
    tags: ['editorial_images'],
    summary: 'Get editorial livefeed items',
  })
  .input(type({ id: type('string'), country: type('string') }))
  .output(EditorialImageContentDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EditorialImagesSearch = os
  .route({
    method: 'GET',
    path: '/v2/editorial/images/search',
    tags: ['editorial_images'],
    summary: 'Search editorial images',
    description:
      'This endpoint searches for editorial images. If you specify more than one search parameter, the API uses an AND condition. For example, if you set the `category` parameter to "Alone,Performing" and also specify a `query` parameter, the results include only images that match the query and are in both the Alone and Performing categories. You can also filter search terms out in the `query` parameter by prefixing the term with NOT.',
  })
  .input(
    type({
      'query?': type('string'),
      'sort?': type("'relevant' | 'newest' | 'oldest'"),
      'category?': type('string'),
      country: type('string'),
      'supplier_code?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'date_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'date_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'cursor?': type('string'),
    }),
  )
  .output(EditorialSearchResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EditorialImagesUpdated = os
  .route({
    method: 'GET',
    path: '/v2/editorial/images/updated',
    tags: ['editorial_images'],
    summary: 'List updated content',
    description:
      'This endpoint lists editorial images that have been updated in the specified time period to update content management systems (CMS) or digital asset management (DAM) systems. In most cases, use the date_updated_start and date_updated_end parameters to specify a range updates based on when the updates happened. You can also use the date_taken_start and date_taken_end parameters to specify a range of updates based on when the image was taken.',
  })
  .input(
    type({
      type: type("'edit' | 'addition'"),
      date_updated_start: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      date_updated_end: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'date_taken_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'date_taken_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'cursor?': type('string'),
      'sort?': type("'newest' | 'oldest'"),
      'supplier_code?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'),
          ),
        ).array(),
      ),
      country: type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 100 & number.integer <= 500'),
    }),
  )
  .output(EditorialUpdatedResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EditorialImagesId = os
  .route({
    method: 'GET',
    path: '/v2/editorial/images/{id}',
    tags: ['editorial_images'],
    summary: 'Get editorial content details',
    description:
      'This endpoint shows information about an editorial image, including a URL to a preview image and the sizes that it is available in.',
  })
  .input(type({ id: type('string'), country: type('string') }))
  .output(EditorialContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2EditorialLicenses = os
  .route({
    method: 'POST',
    path: '/v2/editorial/licenses',
    tags: ['editorial_images'],
    summary: '(Deprecated) License editorial content',
    description:
      'Deprecated; use `POST /v2/editorial/images/licenses` instead to get licenses for one or more editorial images. You must specify the country and one or more editorial images to license. The download links in the response are valid for 8 hours.',
    deprecated: true,
  })
  .input(LicenseEditorialContentRequestSchema)
  .output(LicenseEditorialContentResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EditorialLivefeeds = os
  .route({
    method: 'GET',
    path: '/v2/editorial/livefeeds',
    tags: ['editorial_images'],
    summary: '(Deprecated) Get editorial livefeed list',
    description:
      'Deprecated; use `GET /v2/editorial/images/livefeeds` instead to get a list of editorial livefeeds.',
    deprecated: true,
  })
  .input(
    type({
      country: type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
    }),
  )
  .output(EditorialLivefeedListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EditorialLivefeedsId = os
  .route({
    method: 'GET',
    path: '/v2/editorial/livefeeds/{id}',
    tags: ['editorial_images'],
    summary: '(Deprecated) Get editorial livefeed',
    description:
      'Deprecated: use `GET /v2/editorial/images/livefeeds/{id}` instead to get an editorial livefeed.',
    deprecated: true,
  })
  .input(type({ id: type('string'), country: type('string') }))
  .output(EditorialLivefeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EditorialLivefeedsIdItems = os
  .route({
    method: 'GET',
    path: '/v2/editorial/livefeeds/{id}/items',
    tags: ['editorial_images'],
    summary: '(Deprecated) Get editorial livefeed items',
    description:
      'Deprecated; use `GET /v2/editorial/images/livefeeds/{id}/items` instead to get editorial livefeed items.',
    deprecated: true,
  })
  .input(type({ id: type('string'), country: type('string') }))
  .output(EditorialContentDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EditorialSearch = os
  .route({
    method: 'GET',
    path: '/v2/editorial/search',
    tags: ['editorial_images'],
    summary: '(Deprecated) Search editorial content',
    description:
      'Deprecated; use `GET /v2/editorial/images/search` instead to search for editorial images.',
    deprecated: true,
  })
  .input(
    type({
      'query?': type('string'),
      'sort?': type("'relevant' | 'newest' | 'oldest'"),
      'category?': type('string'),
      country: type('string'),
      'supplier_code?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'date_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'date_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'cursor?': type('string'),
    }),
  )
  .output(EditorialSearchResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EditorialUpdated = os
  .route({
    method: 'GET',
    path: '/v2/editorial/updated',
    tags: ['editorial_images'],
    summary: '(Deprecated) List updated content',
    description:
      'Deprecated; use `GET /v2/editorial/images/updated` instead to get recently updated items.',
    deprecated: true,
  })
  .input(
    type({
      type: type("'edit' | 'addition'"),
      date_updated_start: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      date_updated_end: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'date_taken_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'date_taken_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'cursor?': type('string'),
      'sort?': type("'newest' | 'oldest'"),
      'supplier_code?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'),
          ),
        ).array(),
      ),
      country: type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 100 & number.integer <= 500'),
    }),
  )
  .output(EditorialUpdatedResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EditorialVideosCategories = os
  .route({
    method: 'GET',
    path: '/v2/editorial/videos/categories',
    tags: ['editorial_video'],
    summary: 'List editorial video categories',
    description:
      'This endpoint lists the categories that editorial videos can belong to, which are separate from the categories that other types of assets can belong to.',
  })
  .output(EditorialVideoCategoryResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EditorialVideosLicenses = os
  .route({
    method: 'GET',
    path: '/v2/editorial/videos/licenses',
    tags: ['editorial_video'],
    summary: 'List editorial video licenses',
    description: 'This endpoint lists existing editorial video licenses.',
  })
  .input(
    type({
      'video_id?': type('string'),
      'license?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 200'),
      'sort?': type("'newest' | 'oldest'"),
      'username?': type('string'),
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'download_availability?': type("'all' | 'downloadable' | 'non_downloadable'"),
      'team_history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DownloadHistoryDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2EditorialVideosLicenses = os
  .route({
    method: 'POST',
    path: '/v2/editorial/videos/licenses',
    tags: ['editorial_video'],
    summary: 'License editorial video content',
    description:
      'This endpoint gets licenses for one or more editorial videos. You must specify the country and one or more editorial videos to license. The download links in the response are valid for 8 hours.',
  })
  .input(LicenseEditorialVideoContentRequestSchema)
  .output(LicenseEditorialContentResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EditorialVideosSearch = os
  .route({
    method: 'GET',
    path: '/v2/editorial/videos/search',
    tags: ['editorial_video'],
    summary: 'Search editorial video content',
    description:
      'This endpoint searches for editorial videos. If you specify more than one search parameter, the API uses an AND condition. For example, if you set the `category` parameter to "Alone,Performing" and also specify a `query` parameter, the results include only videos that match the query and are in both the Alone and Performing categories.  You can also filter search terms out in the `query` parameter by prefixing the term with NOT.',
  })
  .input(
    type({
      'query?': type('string'),
      'sort?': type("'relevant' | 'newest' | 'oldest'"),
      'category?': type('string'),
      country: type('string'),
      'supplier_code?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'date_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'date_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'resolution?': type("'4k' | 'high_definition' | 'standard_definition'"),
      'fps?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'cursor?': type('string'),
    }),
  )
  .output(EditorialVideoSearchResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EditorialVideosId = os
  .route({
    method: 'GET',
    path: '/v2/editorial/videos/{id}',
    tags: ['editorial_video'],
    summary: 'Get editorial video content details',
    description:
      'This endpoint shows information about an editorial image, including a URL to a preview image and the sizes that it is available in.',
  })
  .input(type({ id: type('string'), country: type('string'), 'search_id?': type('string') }))
  .output(EditorialVideoContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EditorialId = os
  .route({
    method: 'GET',
    path: '/v2/editorial/{id}',
    tags: ['editorial_images'],
    summary: '(Deprecated) Get editorial content details',
    description:
      'Deprecated; use `GET /v2/editorial/images/{id}` instead to show information about an editorial image, including a URL to a preview image and the sizes that it is available in.',
    deprecated: true,
  })
  .input(type({ id: type('string'), country: type('string'), 'search_id?': type('string') }))
  .output(EditorialContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Images = os
  .route({
    method: 'GET',
    path: '/v2/images',
    tags: ['images'],
    summary: 'List images',
    description:
      'This endpoint lists information about one or more images, including the available sizes.',
  })
  .input(
    type({
      id: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] <= 500')),
      ),
      'view?': type("'minimal' | 'full'"),
      'search_id?': type('string'),
    }),
  )
  .output(ImageDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Images = os
  .route({
    method: 'POST',
    path: '/v2/images',
    tags: ['computer_vision'],
    summary: 'Upload ephemeral images',
    description:
      'Deprecated; use `POST /v2/cv/images` instead. This endpoint uploads an image for reverse image search. The image must be in JPEG or PNG format. To get the search results, pass the ID that this endpoint returns to the `GET /v2/images/{id}/similar` endpoint.',
    deprecated: true,
    successStatus: 201,
  })
  .input(ImageCreateRequestSchema)
  .output(ImageCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ImagesCategories = os
  .route({
    method: 'GET',
    path: '/v2/images/categories',
    tags: ['images'],
    summary: 'List image categories',
    description:
      'This endpoint lists the categories (Shutterstock-assigned genres) that images can belong to.',
  })
  .input(type({ 'language?': LanguageSchema }))
  .output(CategoryDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ImagesCollections = os
  .route({
    method: 'GET',
    path: '/v2/images/collections',
    tags: ['images'],
    summary: 'List image collections',
    description: 'This endpoint lists your collections of images and their basic attributes.',
  })
  .input(
    type({
      'embed?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'share_code' | 'share_url'").array(),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 150'),
    }),
  )
  .output(CollectionDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ImagesCollections = os
  .route({
    method: 'POST',
    path: '/v2/images/collections',
    tags: ['images'],
    summary: 'Create image collections',
    description:
      'This endpoint creates one or more image collections (lightboxes). To add images to the collections, use `POST /v2/images/collections/{id}/items`.',
    successStatus: 201,
    successDescription: 'Successfully created image collection',
  })
  .input(CollectionCreateRequestSchema)
  .output(CollectionCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ImagesCollectionsFeatured = os
  .route({
    method: 'GET',
    path: '/v2/images/collections/featured',
    tags: ['images'],
    summary: 'List featured image collections',
    description:
      'This endpoint lists featured collections of specific types and a name and cover image for each collection.',
  })
  .input(
    type({
      'embed?': type("'share_url'"),
      'type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'photo' | 'editorial' | 'vector'").array(),
      ),
      'asset_hint?': type("'1x' | '2x'"),
    }),
  )
  .output(FeaturedCollectionDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ImagesCollectionsFeaturedId = os
  .route({
    method: 'GET',
    path: '/v2/images/collections/featured/{id}',
    tags: ['images'],
    summary: 'Get the details of featured image collections',
    description:
      'This endpoint gets more detailed information about a featured collection, including its cover image and timestamps for its creation and most recent update. To get the images, use `GET /v2/images/collections/featured/{id}/items`.',
  })
  .input(
    type({ id: type('string'), 'embed?': type("'share_url'"), 'asset_hint?': type("'1x' | '2x'") }),
  )
  .output(FeaturedCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ImagesCollectionsFeaturedIdItems = os
  .route({
    method: 'GET',
    path: '/v2/images/collections/featured/{id}/items',
    tags: ['images'],
    summary: 'Get the contents of featured image collections',
    description:
      'This endpoint lists the IDs of images in a featured collection and the date that each was added.',
  })
  .input(
    type({
      id: type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 150'),
    }),
  )
  .output(CollectionItemDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ImagesCollectionsId = os
  .route({
    method: 'GET',
    path: '/v2/images/collections/{id}',
    tags: ['images'],
    summary: 'Get the details of image collections',
    description:
      'This endpoint gets more detailed information about a collection, including its cover image and timestamps for its creation and most recent update. To get the images in collections, use `GET /v2/images/collections/{id}/items`.',
  })
  .input(
    type({
      id: type('string'),
      'embed?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'share_code' | 'share_url'").array(),
      ),
      'share_code?': type('string'),
    }),
  )
  .output(CollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ImagesCollectionsId = os
  .route({
    method: 'POST',
    path: '/v2/images/collections/{id}',
    tags: ['images'],
    summary: 'Rename image collections',
    description: 'This endpoint sets a new name for an image collection.',
    successStatus: 204,
    successDescription: 'Successfully updated collection',
  })
  .input(
    type({ id: type('string'), name: type('string').describe('The new name of the collection') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2ImagesCollectionsId = os
  .route({
    method: 'DELETE',
    path: '/v2/images/collections/{id}',
    tags: ['images'],
    summary: 'Delete image collections',
    description: 'This endpoint deletes an image collection.',
    successStatus: 204,
    successDescription: 'Successfully deleted collection',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ImagesCollectionsIdItems = os
  .route({
    method: 'GET',
    path: '/v2/images/collections/{id}/items',
    tags: ['images'],
    summary: 'Get the contents of image collections',
    description:
      'This endpoint lists the IDs of images in a collection and the date that each was added.',
  })
  .input(
    type({
      id: type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 150'),
      'share_code?': type('string'),
      'sort?': type("'newest' | 'oldest'"),
    }),
  )
  .output(CollectionItemDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ImagesCollectionsIdItems = os
  .route({
    method: 'POST',
    path: '/v2/images/collections/{id}/items',
    tags: ['images'],
    summary: 'Add images to collections',
    description: 'This endpoint adds one or more images to a collection by image IDs.',
    successStatus: 204,
    successDescription: 'Successfully added collection items',
  })
  .input(
    type({
      id: type('string'),
      items: type(CollectionItemSchema).array().describe('List of items'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2ImagesCollectionsIdItems = os
  .route({
    method: 'DELETE',
    path: '/v2/images/collections/{id}/items',
    tags: ['images'],
    summary: 'Remove images from collections',
    description: 'This endpoint removes one or more images from a collection.',
    successStatus: 204,
    successDescription: 'Successfully removed collection items',
  })
  .input(
    type({
      id: type('string'),
      'item_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ImagesLicenses = os
  .route({
    method: 'GET',
    path: '/v2/images/licenses',
    tags: ['images'],
    summary: 'List image licenses',
    description: 'This endpoint lists existing licenses.',
  })
  .input(
    type({
      'image_id?': type('string').and(/^[1-9]\d*$/),
      'license?': type('string').and(/^.+$/),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'sort?': type("'newest' | 'oldest'"),
      'username?': type('string'),
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'download_availability?': type("'all' | 'downloadable' | 'non_downloadable'"),
      'team_history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DownloadHistoryDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ImagesLicenses = os
  .route({
    method: 'POST',
    path: '/v2/images/licenses',
    tags: ['images'],
    summary: 'License images',
    description:
      'This endpoint gets licenses for one or more images. You must specify the image IDs in the body parameter and other details like the format, size, and subscription ID either in the query parameter or with each image ID in the body parameter. Values in the body parameter override values in the query parameters. The download links in the response are valid for 8 hours.',
  })
  .input(
    type({
      'subscription_id?': type('string'),
      'format?': type("'eps' | 'jpg'"),
      'size?': type("'small' | 'medium' | 'huge' | 'vector' | 'custom'"),
      'search_id?': type('string'),
      images: type(type(type(LicenseImageSchema).or(LicenseImageVectorSchema)).array())
        .and(type('unknown[] <= 50'))
        .describe('Images to create licenses for'),
    }),
  )
  .output(LicenseImageResultDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ImagesLicensesIdDownloads = os
  .route({
    method: 'POST',
    path: '/v2/images/licenses/{id}/downloads',
    tags: ['images'],
    summary: 'Download images',
    description:
      'This endpoint redownloads images that you have already received a license for. The download links in the response are valid for 8 hours.',
  })
  .input(
    type({
      id: type('string'),
      'auth_cookie?': CookieSchema,
      'show_modal?': type('boolean').describe('(Deprecated)'),
      'size?': type("'small' | 'medium' | 'huge' | 'supersize' | 'vector'").describe(
        'Size of the image',
      ),
      'verification_code?': type('string').describe('(Deprecated)'),
    }),
  )
  .output(UrlSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ImagesRecommendations = os
  .route({
    method: 'GET',
    path: '/v2/images/recommendations',
    tags: ['images'],
    summary: 'List recommended images',
    description:
      'This endpoint returns images that customers put in the same collection as the specified image IDs.',
  })
  .input(
    type({
      id: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'max_items?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'safe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(RecommendationDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ImagesSearch = os
  .route({
    method: 'GET',
    path: '/v2/images/search',
    tags: ['images'],
    summary: 'Search for images',
    description:
      'This endpoint searches for images. If you specify more than one search parameter, the API uses an AND condition. Array parameters can be specified multiple times; in this case, the API uses an AND or an OR condition with those values, depending on the parameter. You can also filter search terms out in the `query` parameter by prefixing the term with NOT. Free API accounts show results only from a limited library of media, not the full Shutterstock media library. Also, the number of search fields they can use in a request is limited.',
  })
  .input(
    type({
      'added_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'added_date_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'aspect_ratio_min?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number > 0'),
      'aspect_ratio_max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number > 0'),
      'aspect_ratio?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number > 0'),
      'ai_search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ai_labels_limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
      'ai_industry?': type(
        "'automotive' | 'cpg' | 'finance' | 'healthcare' | 'retail' | 'technology'",
      ),
      'ai_objective?': type("'awareness' | 'traffic' | 'conversions'"),
      'added_date_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'category?': type('string'),
      'color?': type('string'),
      'contributor?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'contributor_country?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'fields?': type('string'),
      'height?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'height_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'height_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'image_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'photo' | 'illustration' | 'vector'").array(),
      ),
      'keyword_safe_search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'language?': LanguageSchema,
      'license?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'commercial' | 'editorial' | 'enhanced'").array(),
      ),
      'model?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'orientation?': type("'horizontal' | 'vertical'"),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
      'people_model_released?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'people_age?': type(
        "'infants' | 'children' | 'teenagers' | '20s' | '30s' | '40s' | '50s' | '60s' | 'older'",
      ),
      'people_ethnicity?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'people_gender?': type("'male' | 'female' | 'both'"),
      'people_number?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 4'),
      'query?': type('string'),
      'region?': type('string | string.ip.v4'),
      'safe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': type("'newest' | 'popular' | 'relevance' | 'random'"),
      'spellcheck_query?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'view?': type("'minimal' | 'full'"),
      'width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'width_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'width_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ImageSearchResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ImagesSearchSuggestions = os
  .route({
    method: 'GET',
    path: '/v2/images/search/suggestions',
    tags: ['images'],
    summary: 'Get suggestions for a search term',
    description: 'This endpoint provides autocomplete suggestions for partial search terms.',
  })
  .input(
    type({
      query: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
    }),
  )
  .output(SuggestionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ImagesSearchSuggestions = os
  .route({
    method: 'POST',
    path: '/v2/images/search/suggestions',
    tags: ['images'],
    summary: 'Get keywords from text',
    description: 'This endpoint returns up to 10 important keywords from a block of plain text.',
  })
  .input(SearchEntitiesRequestSchema)
  .output(SearchEntitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ImagesUpdated = os
  .route({
    method: 'GET',
    path: '/v2/images/updated',
    tags: ['images'],
    summary: 'List updated images',
    description:
      'This endpoint lists images that have been updated in the specified time period to update content management systems (CMS) or digital asset management (DAM) systems. In most cases, use the `interval` parameter to show images that were updated recently, but you can also use the `start_date` and `end_date` parameters to specify a range of no more than three days. Do not use the `interval` parameter with either `start_date` or `end_date`.',
  })
  .input(
    type({
      'type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'addition' | 'deletion' | 'edit'").array(),
      ),
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'interval?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2000'),
      'sort?': type("'newest' | 'oldest'"),
    }),
  )
  .output(UpdatedMediaDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ImagesId = os
  .route({
    method: 'GET',
    path: '/v2/images/{id}',
    tags: ['images'],
    summary: 'Get details about images',
    description:
      'This endpoint shows information about an image, including a URL to a preview image and the sizes that it is available in.',
  })
  .input(
    type({
      id: type('string'),
      'language?': LanguageSchema,
      'view?': type("'minimal' | 'full'"),
      'search_id?': type('string'),
    }),
  )
  .output(ImageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ImagesIdSimilar = os
  .route({
    method: 'GET',
    path: '/v2/images/{id}/similar',
    tags: ['images'],
    summary: 'List similar images',
    description:
      'This endpoint returns images that are visually similar to an image that you specify.',
  })
  .input(
    type({
      id: type('string').and(/^([1-9]\d*)|(U[a-zA-Z0-9]+)$/),
      'language?': LanguageSchema,
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'view?': type("'minimal' | 'full'"),
    }),
  )
  .output(ImageSearchResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2OauthAccessToken = os
  .route({
    method: 'POST',
    path: '/v2/oauth/access_token',
    tags: ['oauth'],
    summary: 'Get access tokens',
    description:
      'This endpoint returns an access token for the specified user and with the specified scopes. The token does not expire until the user changes their password. The body parameters must be encoded as form data.',
  })
  .input(
    type({
      client_id: type('string').describe('Client ID (Consumer Key) of your application'),
      'client_secret?': type('string').describe(
        'Client Secret (Consumer Secret) of your application',
      ),
      'code?': type('string').describe(
        'Response code from the /oauth/authorize flow; required if grant_type=authorization_code',
      ),
      'expires?': type('boolean').describe(
        'Whether or not the token expires, expiring tokens come with a refresh_token to renew the access_token',
      ),
      grant_type: type("'authorization_code' | 'client_credentials' | 'refresh_token'").describe(
        'Grant type: authorization_code generates user tokens, client_credentials generates short-lived client grants',
      ),
      'realm?': type("'customer' | 'contributor'").describe(
        "User type to be authorized (usually 'customer')",
      ),
      'refresh_token?': type('string').describe(
        'Pass this along with grant_type=refresh_token to get a fresh access token',
      ),
    }),
  )
  .output(OauthAccessTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2OauthAuthorize = os
  .route({
    method: 'GET',
    path: '/v2/oauth/authorize',
    tags: ['oauth'],
    summary: 'Authorize applications',
    description:
      "This endpoint returns a redirect URI (in the 'Location' header) that the customer uses to authorize your application and, together with POST /v2/oauth/access_token, generate an access token that represents that authorization.",
  })
  .input(
    type({
      client_id: type('string'),
      'realm?': type("'customer' | 'contributor'"),
      redirect_uri: type('string'),
      response_type: type("'code'"),
      'scope?': type('string'),
      state: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Sfx = os
  .route({
    method: 'GET',
    path: '/v2/sfx',
    tags: ['sound_effects'],
    summary: 'List details about sound effects',
    description: 'This endpoint shows information about sound effects.',
  })
  .input(
    type({
      id: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] <= 500')),
      ),
      'view?': type("'minimal' | 'full'"),
      'language?': LanguageSchema,
      'library?': type("'shutterstock' | 'premier' | 'premiumbeat'"),
      'search_id?': type('string'),
    }),
  )
  .output(SFXDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SfxLicenses = os
  .route({
    method: 'GET',
    path: '/v2/sfx/licenses',
    tags: ['sound_effects'],
    summary: 'List sound effects licenses',
    description: 'This endpoint lists existing licenses.',
  })
  .input(
    type({
      'sfx_id?': type('string').and(/^[1-9]\d*$/),
      'license?': type('string').and(/^.+$/),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'sort?': type("'newest' | 'oldest'"),
      'username?': type('string').and(/^.+$/),
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'license_id?': type('string').and(/^.+$/),
      'download_availability?': type("'all' | 'downloadable' | 'non_downloadable'"),
      'team_history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DownloadHistoryDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2SfxLicenses = os
  .route({
    method: 'POST',
    path: '/v2/sfx/licenses',
    tags: ['sound_effects'],
    summary: 'License sound effects',
    description: 'This endpoint licenses sounds effect assets.',
  })
  .input(LicenseSFXRequestSchema)
  .output(LicenseSFXResultDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2SfxLicensesIdDownloads = os
  .route({
    method: 'POST',
    path: '/v2/sfx/licenses/{id}/downloads',
    tags: ['sound_effects'],
    summary: 'Download sound effects',
    description:
      'This endpoint redownloads sound effects that you have already received a license for. The download links in the response are valid for 8 hours.',
  })
  .input(type({ id: type('string') }))
  .output(SfxUrlSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SfxSearch = os
  .route({
    method: 'GET',
    path: '/v2/sfx/search',
    tags: ['sound_effects'],
    summary: 'Search for sound effects',
    description:
      'This endpoint searches for sound effects. If you specify more than one search parameter, the API uses an AND condition.',
  })
  .input(
    type({
      'added_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'added_date_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'added_date_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'duration?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'duration_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'duration_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'query?': type('string'),
      'safe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': type("'popular' | 'newest' | 'relevance' | 'random' | 'oldest'"),
      'view?': type("'minimal' | 'full'"),
      'language?': LanguageSchema,
    }),
  )
  .output(SFXSearchResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SfxId = os
  .route({
    method: 'GET',
    path: '/v2/sfx/{id}',
    tags: ['sound_effects'],
    summary: 'Get details about sound effects',
    description: 'This endpoint shows information about a sound effect.',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'language?': LanguageSchema,
      'view?': type("'minimal' | 'full'"),
      'library?': type("'shutterstock' | 'premier' | 'premiumbeat'"),
      'search_id?': type('string'),
    }),
  )
  .output(SFXSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Test = os
  .route({ method: 'GET', path: '/v2/test', tags: ['test'], summary: 'Echo text' })
  .input(type({ 'text?': type('string') }))
  .output(TestEchoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2TestValidate = os
  .route({ method: 'GET', path: '/v2/test/validate', tags: ['test'], summary: 'Validate input' })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tag?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(TestValidateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2User = os
  .route({ method: 'GET', path: '/v2/user', tags: ['users'], summary: 'Get user details' })
  .output(UserDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserAccessToken = os
  .route({
    method: 'GET',
    path: '/v2/user/access_token',
    tags: ['users'],
    summary: 'Get access token details',
  })
  .output(AccessTokenDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserSubscriptions = os
  .route({
    method: 'GET',
    path: '/v2/user/subscriptions',
    tags: ['users'],
    summary: 'List user subscriptions',
  })
  .output(SubscriptionDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Videos = os
  .route({
    method: 'GET',
    path: '/v2/videos',
    tags: ['videos'],
    summary: 'List videos',
    description:
      'This endpoint lists information about one or more videos, including the aspect ratio and URLs to previews.',
  })
  .input(
    type({
      id: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('1 <= unknown[] <= 500')),
      ),
      'view?': type("'minimal' | 'full'"),
      'search_id?': type('string'),
    }),
  )
  .output(VideoDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VideosCategories = os
  .route({
    method: 'GET',
    path: '/v2/videos/categories',
    tags: ['videos'],
    summary: 'List video categories',
    description:
      'This endpoint lists the categories (Shutterstock-assigned genres) that videos can belong to.',
  })
  .input(type({ 'language?': LanguageSchema }))
  .output(CategoryDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VideosCollections = os
  .route({
    method: 'GET',
    path: '/v2/videos/collections',
    tags: ['videos'],
    summary: 'List video collections',
    description: 'This endpoint lists your collections of videos and their basic attributes.',
  })
  .input(
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 150'),
      'embed?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'share_code' | 'share_url'").array(),
      ),
    }),
  )
  .output(CollectionDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2VideosCollections = os
  .route({
    method: 'POST',
    path: '/v2/videos/collections',
    tags: ['videos'],
    summary: 'Create video collections',
    description:
      'This endpoint creates one or more collections (clipboxes). To add videos to collections, use `POST /v2/videos/collections/{id}/items`.',
    successStatus: 201,
    successDescription: 'Successfully created video collection',
  })
  .input(CollectionCreateRequestSchema)
  .output(CollectionCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VideosCollectionsFeatured = os
  .route({
    method: 'GET',
    path: '/v2/videos/collections/featured',
    tags: ['videos'],
    summary: 'List featured video collections',
    description:
      'This endpoint lists featured video collections and a name and cover video for each collection.',
  })
  .input(type({ 'embed?': type("'share_url'") }))
  .output(FeaturedCollectionDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VideosCollectionsFeaturedId = os
  .route({
    method: 'GET',
    path: '/v2/videos/collections/featured/{id}',
    tags: ['videos'],
    summary: 'Get the details of featured video collections',
    description:
      'This endpoint gets more detailed information about a featured video collection, including its cover video and timestamps for its creation and most recent update. To get the videos, use `GET /v2/videos/collections/featured/{id}/items`.',
  })
  .input(type({ id: type('string'), 'embed?': type("'share_url'") }))
  .output(FeaturedCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VideosCollectionsFeaturedIdItems = os
  .route({
    method: 'GET',
    path: '/v2/videos/collections/featured/{id}/items',
    tags: ['videos'],
    summary: 'Get the contents of featured video collections',
    description:
      'This endpoint lists the IDs of videos in a featured collection and the date that each was added.',
  })
  .input(
    type({
      id: type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 150'),
    }),
  )
  .output(VideoCollectionItemDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VideosCollectionsId = os
  .route({
    method: 'GET',
    path: '/v2/videos/collections/{id}',
    tags: ['videos'],
    summary: 'Get the details of video collections',
    description:
      'This endpoint gets more detailed information about a collection, including the timestamp for its creation and the number of videos in it. To get the videos in collections, use GET /v2/videos/collections/{id}/items.',
  })
  .input(
    type({
      id: type('string'),
      'embed?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'share_code' | 'share_url'").array(),
      ),
      'share_code?': type('string'),
    }),
  )
  .output(CollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2VideosCollectionsId = os
  .route({
    method: 'POST',
    path: '/v2/videos/collections/{id}',
    tags: ['videos'],
    summary: 'Rename video collections',
    description: 'This endpoint sets a new name for a collection.',
    successStatus: 204,
    successDescription: 'Successfully updated collection',
  })
  .input(
    type({ id: type('string'), name: type('string').describe('The new name of the collection') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2VideosCollectionsId = os
  .route({
    method: 'DELETE',
    path: '/v2/videos/collections/{id}',
    tags: ['videos'],
    summary: 'Delete video collections',
    description: 'This endpoint deletes a collection.',
    successStatus: 204,
    successDescription: 'Successfully deleted collection',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VideosCollectionsIdItems = os
  .route({
    method: 'GET',
    path: '/v2/videos/collections/{id}/items',
    tags: ['videos'],
    summary: 'Get the contents of video collections',
    description:
      'This endpoint lists the IDs of videos in a collection and the date that each was added.',
  })
  .input(
    type({
      id: type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 150'),
      'share_code?': type('string'),
      'sort?': type("'newest' | 'oldest'"),
    }),
  )
  .output(CollectionItemDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2VideosCollectionsIdItems = os
  .route({
    method: 'POST',
    path: '/v2/videos/collections/{id}/items',
    tags: ['videos'],
    summary: 'Add videos to collections',
    description: 'This endpoint adds one or more videos to a collection by video IDs.',
    successStatus: 204,
    successDescription: 'Successfully added collection items',
  })
  .input(
    type({
      id: type('string'),
      items: type(CollectionItemSchema).array().describe('List of items'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2VideosCollectionsIdItems = os
  .route({
    method: 'DELETE',
    path: '/v2/videos/collections/{id}/items',
    tags: ['videos'],
    summary: 'Remove videos from collections',
    description: 'This endpoint removes one or more videos from a collection.',
    successStatus: 204,
    successDescription: 'Successfully removed collection items',
  })
  .input(
    type({
      id: type('string'),
      'item_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VideosLicenses = os
  .route({
    method: 'GET',
    path: '/v2/videos/licenses',
    tags: ['videos'],
    summary: 'List video licenses',
    description: 'This endpoint lists existing licenses.',
  })
  .input(
    type({
      'video_id?': type('string').and(/^[1-9]\d*$/),
      'license?': type('string').and(/^.+$/),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'sort?': type("'newest' | 'oldest'"),
      'username?': type('string'),
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'download_availability?': type("'all' | 'downloadable' | 'non_downloadable'"),
      'team_history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DownloadHistoryDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2VideosLicenses = os
  .route({
    method: 'POST',
    path: '/v2/videos/licenses',
    tags: ['videos'],
    summary: 'License videos',
    description:
      'This endpoint gets licenses for one or more videos. You must specify the video IDs in the body parameter and the size and subscription ID either in the query parameter or with each video ID in the body parameter. Values in the body parameter override values in the query parameters. The download links in the response are valid for 8 hours.',
  })
  .input(
    type({
      'subscription_id?': type('string'),
      'size?': type("'web' | 'sd' | 'hd' | '4k'"),
      'search_id?': type('string'),
      videos: type(type(LicenseVideoSchema).array())
        .and(type('unknown[] <= 50'))
        .describe('Videos to license'),
    }),
  )
  .output(LicenseVideoResultDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2VideosLicensesIdDownloads = os
  .route({
    method: 'POST',
    path: '/v2/videos/licenses/{id}/downloads',
    tags: ['videos'],
    summary: 'Download videos',
    description: 'This endpoint redownloads videos that you have already received a license for.',
  })
  .input(
    type({
      id: type('string'),
      'auth_cookie?': CookieSchema,
      'show_modal?': type('boolean').describe('(Deprecated)'),
      'size?': type("'web' | 'sd' | 'hd' | '4k'").describe('Size of the video'),
      'verification_code?': type('string').describe('(Deprecated)'),
    }),
  )
  .output(UrlSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VideosSearch = os
  .route({
    method: 'GET',
    path: '/v2/videos/search',
    tags: ['videos'],
    summary: 'Search for videos',
    description:
      'This endpoint searches for videos. If you specify more than one search parameter, the API uses an AND condition. Array parameters can be specified multiple times; in this case, the API uses an AND or an OR condition with those values, depending on the parameter. You can also filter search terms out in the `query` parameter by prefixing the term with NOT.',
  })
  .input(
    type({
      'added_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'added_date_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'added_date_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'aspect_ratio?': type("'4_3' | '16_9' | 'nonstandard'"),
      'category?': type('string'),
      'contributor?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'contributor_country?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'duration?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'duration_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'duration_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fps?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'fps_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'fps_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'keyword_safe_search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'language?': LanguageSchema,
      'license?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'commercial' | 'editorial'").array(),
      ),
      'model?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
      'people_age?': type(
        "'infants' | 'children' | 'teenagers' | '20s' | '30s' | '40s' | '50s' | '60s' | 'older'",
      ),
      'people_ethnicity?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'african' | 'african_american' | 'black' | 'brazilian' | 'chinese' | 'caucasian' | 'east_asian' | 'hispanic' | 'japanese' | 'middle_eastern' | 'native_american' | 'pacific_islander' | 'south_asian' | 'southeast_asian' | 'other'",
        ).array(),
      ),
      'people_gender?': type("'male' | 'female' | 'both'"),
      'people_number?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 4'),
      'people_model_released?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'query?': type('string'),
      'resolution?': type("'4k' | 'standard_definition' | 'high_definition'"),
      'safe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': type("'newest' | 'popular' | 'relevance' | 'random'"),
      'view?': type("'minimal' | 'full'"),
    }),
  )
  .output(VideoSearchResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VideosSearchSuggestions = os
  .route({
    method: 'GET',
    path: '/v2/videos/search/suggestions',
    tags: ['videos'],
    summary: 'Get suggestions for a search term',
    description: 'This endpoint provides autocomplete suggestions for partial search terms.',
  })
  .input(
    type({
      query: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
    }),
  )
  .output(SuggestionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VideosUpdated = os
  .route({
    method: 'GET',
    path: '/v2/videos/updated',
    tags: ['videos'],
    summary: 'List updated videos',
    description:
      'This endpoint lists videos that have been updated in the specified time period to update content management systems (CMS) or digital asset management (DAM) systems. In most cases, use the `interval` parameter to show videos that were updated recently, but you can also use the `start_date` and `end_date` parameters to specify a range of no more than three days. Do not use the `interval` parameter with either `start_date` or `end_date`.',
  })
  .input(
    type({
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'interval?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2000'),
      'sort?': type("'newest' | 'oldest'"),
    }),
  )
  .output(UpdatedMediaDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VideosId = os
  .route({
    method: 'GET',
    path: '/v2/videos/{id}',
    tags: ['videos'],
    summary: 'Get details about videos',
    description:
      'This endpoint shows information about a video, including URLs to previews and the sizes that it is available in.',
  })
  .input(
    type({
      id: type('string'),
      'language?': LanguageSchema,
      'view?': type("'minimal' | 'full'"),
      'search_id?': type('string'),
    }),
  )
  .output(VideoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VideosIdSimilar = os
  .route({
    method: 'GET',
    path: '/v2/videos/{id}/similar',
    tags: ['videos'],
    summary: 'List similar videos',
    description: 'This endpoint searches for videos that are similar to a video that you specify.',
  })
  .input(
    type({
      id: type('string'),
      'language?': LanguageSchema,
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'view?': type("'minimal' | 'full'"),
    }),
  )
  .output(VideoSearchResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
