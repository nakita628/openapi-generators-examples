import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      render_speed_over: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      band_id: v.optional(v.string()),
      band_name: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.maxLength(20),
        ),
      ),
      instrument_name: v.optional(v.string()),
      instrument_id: v.optional(v.string()),
      tempo: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      tempo_to: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      tempo_from: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      name: v.optional(v.string()),
      tag: v.optional(v.string()),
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
    v.object({
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      name: v.optional(v.string()),
      tag: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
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
    v.object({
      id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.regex(/^[1-9]\d*$/))),
        v.minLength(1),
        v.maxLength(500),
      ),
      view: v.optional(v.optional(v.picklist(['minimal', 'full']), 'minimal')),
      search_id: v.optional(v.string()),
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(150),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      embed: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['share_code', 'share_url'])),
        ),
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
    v.object({
      id: v.string(),
      embed: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['share_code', 'share_url'])),
        ),
      ),
      share_code: v.optional(v.string()),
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
    v.object({
      id: v.string(),
      name: v.pipe(v.string(), v.description('The new name of the collection')),
    }),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(150),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      share_code: v.optional(v.string()),
      sort: v.optional(v.optional(v.picklist(['newest', 'oldest']), 'oldest')),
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
    v.object({
      id: v.string(),
      items: v.pipe(v.array(CollectionItemSchema), v.description('List of items')),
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
    v.object({
      id: v.string(),
      item_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
  .input(v.object({ language: v.optional(v.string()) }))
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
  .input(v.object({ language: v.optional(v.string()) }))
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
    v.object({
      audio_id: v.optional(v.string()),
      license: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      sort: v.optional(v.optional(v.picklist(['newest', 'oldest']), 'newest')),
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
        v.optional(v.picklist(['all', 'downloadable', 'non_downloadable']), 'all'),
      ),
      team_history: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ language: v.optional(v.string()) }))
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
    v.object({
      artists: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      bpm: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      bpm_from: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      bpm_to: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      duration: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      duration_from: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      duration_to: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      genre: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      is_instrumental: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      instruments: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      moods: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(500),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      query: v.optional(v.string()),
      sort: v.optional(
        v.picklist(['score', 'ranking_all', 'artist', 'title', 'bpm', 'freshness', 'duration']),
      ),
      sort_order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
      vocal_description: v.optional(v.string()),
      view: v.optional(v.optional(v.picklist(['minimal', 'full']), 'minimal')),
      fields: v.optional(v.string()),
      library: v.optional(v.optional(v.picklist(['shutterstock', 'premier']), 'premier')),
      language: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      view: v.optional(v.optional(v.picklist(['minimal', 'full']), 'full')),
      search_id: v.optional(v.string()),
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
      aspect_ratio_min: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', exclusiveMinimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.gtValue(0),
        ),
      ),
      aspect_ratio_max: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', exclusiveMinimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.gtValue(0),
        ),
      ),
      aspect_ratio: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', exclusiveMinimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.gtValue(0),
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
      category: v.optional(v.string()),
      color: v.optional(v.string()),
      contributor: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      contributor_country: v.optional(
        v.union([
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      fields: v.optional(v.string()),
      height: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      height_from: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      height_to: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      image_type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['photo', 'illustration', 'vector'])),
        ),
      ),
      keyword_safe_search: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      language: v.optional(LanguageSchema),
      license: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.optional(v.picklist(['commercial', 'editorial', 'enhanced']), 'commercial')),
        ),
      ),
      model: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      orientation: v.optional(v.picklist(['horizontal', 'vertical'])),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 20 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(20),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      people_model_released: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      people_gender: v.optional(v.picklist(['male', 'female', 'both'])),
      people_number: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 4 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(4),
        ),
      ),
      region: v.optional(v.union([v.string(), v.pipe(v.string(), v.ipv4())])),
      safe: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      sort: v.optional(
        v.optional(v.picklist(['newest', 'popular', 'relevance', 'random']), 'popular'),
      ),
      spellcheck_query: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      view: v.optional(v.optional(v.picklist(['minimal', 'full']), 'minimal')),
      width: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      width_from: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      width_to: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 2, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(2),
              v.maxValue(50),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      sort: v.optional(v.optional(v.picklist(['newest', 'oldest']), 'newest')),
      shared: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
  .input(v.object({ collection_id: v.string() }))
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
    v.object({
      collection_id: v.string(),
      cover_asset: v.optional(v.object({ id: v.string() })),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100000))),
      visibility: v.optional(v.picklist(['private', 'public'])),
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
    v.object({
      collection_id: v.string(),
      items: v.pipe(v.array(CreateCatalogCollectionItemSchema), v.minLength(1), v.maxLength(50)),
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
    v.object({
      collection_id: v.string(),
      items: v.pipe(v.array(RemoveCatalogCollectionItemSchema), v.minLength(1), v.maxLength(50)),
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
    v.object({
      sort: v.optional(v.optional(v.picklist(['newest', 'oldest']), 'newest')),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(500),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      query: v.optional(v.string()),
      collection_id: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(50),
          ),
          v.metadata({ examples: [['123456', '456789', '13579']] }),
        ),
      ),
      asset_type: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          ),
          v.metadata({ examples: [['image', 'editorial-image']] }),
        ),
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
    v.object({
      id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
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
  .input(v.object({ contributor_id: v.string() }))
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
    v.object({
      contributor_id: v.string(),
      sort: v.optional(v.picklist(['newest', 'last_updated', 'item_count'])),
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
  .input(v.object({ contributor_id: v.string(), id: v.string() }))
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
    v.object({
      contributor_id: v.string(),
      id: v.string(),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      sort: v.optional(v.picklist(['newest', 'oldest'])),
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
  .input(v.object({ asset_id: v.union([v.string(), v.string()]) }))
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
    v.object({
      asset_id: v.string(),
      license: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['commercial', 'editorial'])),
          ),
          ['commercial'],
        ),
      ),
      safe: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      language: v.optional(LanguageSchema),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      view: v.optional(v.optional(v.picklist(['minimal', 'full']), 'minimal')),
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
    v.object({
      asset_id: v.string(),
      license: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['commercial', 'editorial'])),
          ),
          ['commercial'],
        ),
      ),
      safe: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      language: v.optional(LanguageSchema),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      view: v.optional(v.optional(v.picklist(['minimal', 'full']), 'minimal')),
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
    v.object({
      image_id: v.optional(v.string()),
      license: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      sort: v.optional(v.optional(v.picklist(['newest', 'oldest']), 'newest')),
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
        v.optional(v.picklist(['all', 'downloadable', 'non_downloadable']), 'all'),
      ),
      team_history: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
    v.object({
      country: v.string(),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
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
  .input(v.object({ id: v.string(), country: v.string() }))
  .output(EditorialImageLivefeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EditorialImagesLivefeedsIdItems = os
  .route({
    method: 'GET',
    path: '/v2/editorial/images/livefeeds/{id}/items',
    tags: ['editorial_images'],
    summary: 'Get editorial livefeed items',
  })
  .input(v.object({ id: v.string(), country: v.string() }))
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
    v.object({
      query: v.optional(v.string()),
      sort: v.optional(v.optional(v.picklist(['relevant', 'newest', 'oldest']), 'relevant')),
      category: v.optional(v.string()),
      country: v.string(),
      supplier_code: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      cursor: v.optional(v.string()),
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
      sort: v.optional(v.optional(v.picklist(['newest', 'oldest']), 'newest')),
      supplier_code: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.maxCodePoints(5))),
        ),
      ),
      country: v.string(),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 100, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(100),
              v.maxValue(500),
            ),
            '500',
          ),
          v.metadata({ default: 500 }),
        ),
      ),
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
  .input(v.object({ id: v.string(), country: v.string() }))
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
    v.object({
      country: v.string(),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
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
  .input(v.object({ id: v.string(), country: v.string() }))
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
  .input(v.object({ id: v.string(), country: v.string() }))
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
    v.object({
      query: v.optional(v.string()),
      sort: v.optional(v.optional(v.picklist(['relevant', 'newest', 'oldest']), 'relevant')),
      category: v.optional(v.string()),
      country: v.string(),
      supplier_code: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      cursor: v.optional(v.string()),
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
      sort: v.optional(v.optional(v.picklist(['newest', 'oldest']), 'newest')),
      supplier_code: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.maxCodePoints(5))),
        ),
      ),
      country: v.string(),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 100, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(100),
              v.maxValue(500),
            ),
            '500',
          ),
          v.metadata({ default: 500 }),
        ),
      ),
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
    v.object({
      video_id: v.optional(v.string()),
      license: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      sort: v.optional(v.optional(v.picklist(['newest', 'oldest']), 'newest')),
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
        v.optional(v.picklist(['all', 'downloadable', 'non_downloadable']), 'all'),
      ),
      team_history: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
    v.object({
      query: v.optional(v.string()),
      sort: v.optional(v.optional(v.picklist(['relevant', 'newest', 'oldest']), 'relevant')),
      category: v.optional(v.string()),
      country: v.string(),
      supplier_code: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
      fps: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      cursor: v.optional(v.string()),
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
  .input(v.object({ id: v.string(), country: v.string(), search_id: v.optional(v.string()) }))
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
  .input(v.object({ id: v.string(), country: v.string(), search_id: v.optional(v.string()) }))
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
    v.object({
      id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.maxLength(500),
      ),
      view: v.optional(v.optional(v.picklist(['minimal', 'full']), 'minimal')),
      search_id: v.optional(v.string()),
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
  .input(v.object({ language: v.optional(LanguageSchema) }))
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
    v.object({
      embed: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['share_code', 'share_url'])),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(150),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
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
    v.object({
      embed: v.optional(v.literal('share_url')),
      type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['photo', 'editorial', 'vector'])),
        ),
      ),
      asset_hint: v.optional(v.optional(v.picklist(['1x', '2x']), '1x')),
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
    v.object({
      id: v.string(),
      embed: v.optional(v.literal('share_url')),
      asset_hint: v.optional(v.optional(v.picklist(['1x', '2x']), '1x')),
    }),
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
    v.object({
      id: v.string(),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(150),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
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
    v.object({
      id: v.string(),
      embed: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['share_code', 'share_url'])),
        ),
      ),
      share_code: v.optional(v.string()),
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
    v.object({
      id: v.string(),
      name: v.pipe(v.string(), v.description('The new name of the collection')),
    }),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(150),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      share_code: v.optional(v.string()),
      sort: v.optional(v.optional(v.picklist(['newest', 'oldest']), 'oldest')),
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
    v.object({
      id: v.string(),
      items: v.pipe(v.array(CollectionItemSchema), v.description('List of items')),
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
    v.object({
      id: v.string(),
      item_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
    v.object({
      image_id: v.optional(v.pipe(v.string(), v.regex(/^[1-9]\d*$/))),
      license: v.optional(v.pipe(v.string(), v.regex(/^.+$/))),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      sort: v.optional(v.optional(v.picklist(['newest', 'oldest']), 'newest')),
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
        v.optional(v.picklist(['all', 'downloadable', 'non_downloadable']), 'all'),
      ),
      team_history: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
    v.object({
      subscription_id: v.optional(v.string()),
      format: v.optional(v.picklist(['eps', 'jpg'])),
      size: v.optional(
        v.optional(v.picklist(['small', 'medium', 'huge', 'vector', 'custom']), 'huge'),
      ),
      search_id: v.optional(v.string()),
      images: v.pipe(
        v.pipe(v.array(v.union([LicenseImageSchema, LicenseImageVectorSchema])), v.maxLength(50)),
        v.description('Images to create licenses for'),
      ),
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
    v.object({
      id: v.string(),
      auth_cookie: v.optional(CookieSchema),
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
    v.object({
      id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      max_items: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      safe: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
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
      aspect_ratio_min: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', exclusiveMinimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.gtValue(0),
        ),
      ),
      aspect_ratio_max: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', exclusiveMinimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.gtValue(0),
        ),
      ),
      aspect_ratio: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', exclusiveMinimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.gtValue(0),
        ),
      ),
      ai_search: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ai_labels_limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(500),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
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
      contributor: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      contributor_country: v.optional(
        v.union([
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      fields: v.optional(v.string()),
      height: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      height_from: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      height_to: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      image_type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['photo', 'illustration', 'vector'])),
        ),
      ),
      keyword_safe_search: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      language: v.optional(LanguageSchema),
      license: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.optional(v.picklist(['commercial', 'editorial', 'enhanced']), 'commercial')),
        ),
      ),
      model: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      orientation: v.optional(v.picklist(['horizontal', 'vertical'])),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(500),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      people_model_released: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      people_gender: v.optional(v.picklist(['male', 'female', 'both'])),
      people_number: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 4 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(4),
        ),
      ),
      query: v.optional(v.string()),
      region: v.optional(v.union([v.string(), v.pipe(v.string(), v.ipv4())])),
      safe: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      sort: v.optional(
        v.optional(v.picklist(['newest', 'popular', 'relevance', 'random']), 'popular'),
      ),
      spellcheck_query: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      view: v.optional(v.optional(v.picklist(['minimal', 'full']), 'minimal')),
      width: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      width_from: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      width_to: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      query: v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(25),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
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
    v.object({
      type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['addition', 'deletion', 'edit'])),
        ),
      ),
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
      interval: v.optional(v.optional(v.string(), '1 HOUR')),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(2000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.picklist(['newest', 'oldest']), 'newest')),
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
    v.object({
      id: v.string(),
      language: v.optional(LanguageSchema),
      view: v.optional(v.optional(v.picklist(['minimal', 'full']), 'full')),
      search_id: v.optional(v.string()),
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^([1-9]\d*)|(U[a-zA-Z0-9]+)$/)),
      language: v.optional(LanguageSchema),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      view: v.optional(v.optional(v.picklist(['minimal', 'full']), 'minimal')),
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
    v.object({
      client_id: v.pipe(v.string(), v.description('Client ID (Consumer Key) of your application')),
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
    v.object({
      client_id: v.string(),
      realm: v.optional(v.optional(v.picklist(['customer', 'contributor']), 'customer')),
      redirect_uri: v.string(),
      response_type: v.literal('code'),
      scope: v.optional(v.optional(v.string(), 'user.view')),
      state: v.string(),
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
    v.object({
      id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.maxLength(500),
      ),
      view: v.optional(v.optional(v.picklist(['minimal', 'full']), 'minimal')),
      language: v.optional(LanguageSchema),
      library: v.optional(v.picklist(['shutterstock', 'premier', 'premiumbeat'])),
      search_id: v.optional(v.string()),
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
    v.object({
      sfx_id: v.optional(v.pipe(v.string(), v.regex(/^[1-9]\d*$/))),
      license: v.optional(v.pipe(v.string(), v.regex(/^.+$/))),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      sort: v.optional(v.optional(v.picklist(['newest', 'oldest']), 'newest')),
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
        v.optional(v.picklist(['all', 'downloadable', 'non_downloadable']), 'all'),
      ),
      team_history: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
  .input(v.object({ id: v.string() }))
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
      duration: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      duration_from: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      duration_to: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      query: v.optional(v.string()),
      safe: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      sort: v.optional(
        v.optional(v.picklist(['popular', 'newest', 'relevance', 'random', 'oldest']), 'popular'),
      ),
      view: v.optional(v.optional(v.picklist(['minimal', 'full']), 'minimal')),
      language: v.optional(LanguageSchema),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      language: v.optional(LanguageSchema),
      view: v.optional(v.optional(v.picklist(['minimal', 'full']), 'minimal')),
      library: v.optional(v.picklist(['shutterstock', 'premier', 'premiumbeat'])),
      search_id: v.optional(v.string()),
    }),
  )
  .output(SFXSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Test = os
  .route({ method: 'GET', path: '/v2/test', tags: ['test'], summary: 'Echo text' })
  .input(v.object({ text: v.optional(v.optional(v.string(), 'ok')) }))
  .output(TestEchoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2TestValidate = os
  .route({ method: 'GET', path: '/v2/test/validate', tags: ['test'], summary: 'Validate input' })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      tag: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.minLength(1),
        v.maxLength(500),
      ),
      view: v.optional(v.optional(v.picklist(['minimal', 'full']), 'minimal')),
      search_id: v.optional(v.string()),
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
  .input(v.object({ language: v.optional(LanguageSchema) }))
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(150),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      embed: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['share_code', 'share_url'])),
        ),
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
  .input(v.object({ embed: v.optional(v.literal('share_url')) }))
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
  .input(v.object({ id: v.string(), embed: v.optional(v.literal('share_url')) }))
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
    v.object({
      id: v.string(),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(150),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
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
    v.object({
      id: v.string(),
      embed: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['share_code', 'share_url'])),
        ),
      ),
      share_code: v.optional(v.string()),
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
    v.object({
      id: v.string(),
      name: v.pipe(v.string(), v.description('The new name of the collection')),
    }),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(150),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      share_code: v.optional(v.string()),
      sort: v.optional(v.optional(v.picklist(['newest', 'oldest']), 'oldest')),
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
    v.object({
      id: v.string(),
      items: v.pipe(v.array(CollectionItemSchema), v.description('List of items')),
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
    v.object({
      id: v.string(),
      item_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
    v.object({
      video_id: v.optional(v.pipe(v.string(), v.regex(/^[1-9]\d*$/))),
      license: v.optional(v.pipe(v.string(), v.regex(/^.+$/))),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      sort: v.optional(v.optional(v.picklist(['newest', 'oldest']), 'newest')),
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
        v.optional(v.picklist(['all', 'downloadable', 'non_downloadable']), 'all'),
      ),
      team_history: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
    v.object({
      subscription_id: v.optional(v.string()),
      size: v.optional(v.optional(v.picklist(['web', 'sd', 'hd', '4k']), 'web')),
      search_id: v.optional(v.string()),
      videos: v.pipe(
        v.pipe(v.array(LicenseVideoSchema), v.maxLength(50)),
        v.description('Videos to license'),
      ),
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
    v.object({
      id: v.string(),
      auth_cookie: v.optional(CookieSchema),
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
      contributor: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      contributor_country: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      duration: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      duration_from: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      duration_to: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      fps: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      fps_from: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      fps_to: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      keyword_safe_search: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      language: v.optional(LanguageSchema),
      license: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.optional(v.picklist(['commercial', 'editorial']), 'commercial')),
        ),
      ),
      model: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(500),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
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
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      people_gender: v.optional(v.picklist(['male', 'female', 'both'])),
      people_number: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 4 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(4),
        ),
      ),
      people_model_released: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      query: v.optional(v.string()),
      resolution: v.optional(v.picklist(['4k', 'standard_definition', 'high_definition'])),
      safe: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      sort: v.optional(
        v.optional(v.picklist(['newest', 'popular', 'relevance', 'random']), 'popular'),
      ),
      view: v.optional(v.optional(v.picklist(['minimal', 'full']), 'minimal')),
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
    v.object({
      query: v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(25),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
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
      interval: v.optional(v.optional(v.string(), '1 HOUR')),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(2000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(v.picklist(['newest', 'oldest']), 'newest')),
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
    v.object({
      id: v.string(),
      language: v.optional(LanguageSchema),
      view: v.optional(v.optional(v.picklist(['minimal', 'full']), 'full')),
      search_id: v.optional(v.string()),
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
    v.object({
      id: v.string(),
      language: v.optional(LanguageSchema),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      view: v.optional(v.optional(v.picklist(['minimal', 'full']), 'minimal')),
    }),
  )
  .output(VideoSearchResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
