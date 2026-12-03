import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  ChannelMappingOptionsDtoSchema,
  ChannelTypeSchema,
  GetProgramsDtoSchema,
  GuideInfoSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemSortBySchema,
  ListingsProviderInfoSchema,
  LiveTvInfoSchema,
  NameIdPairSchema,
  RecordingStatusSchema,
  SeriesTimerInfoDtoQueryResultSchema,
  SeriesTimerInfoDtoSchema,
  SetChannelMappingDtoSchema,
  SortOrderSchema,
  TimerInfoDtoQueryResultSchema,
  TimerInfoDtoSchema,
  TunerChannelMappingSchema,
  TunerHostInfoSchema,
} from '../components'

export const getLiveTvChannelMappingOptions = os
  .route({
    method: 'GET',
    path: '/LiveTv/ChannelMappingOptions',
    tags: ['LiveTv'],
    summary: 'Get channel mapping options.',
    successDescription: 'Channel mapping options returned.',
  })
  .input(v.object({ providerId: v.optional(v.string()) }))
  .output(ChannelMappingOptionsDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLiveTvChannelMappings = os
  .route({
    method: 'POST',
    path: '/LiveTv/ChannelMappings',
    tags: ['LiveTv'],
    summary: 'Set channel mappings.',
    successDescription: 'Created channel mapping returned.',
  })
  .input(v.pipe(SetChannelMappingDtoSchema, v.description('Set channel mapping dto.')))
  .output(TunerChannelMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvChannels = os
  .route({
    method: 'GET',
    path: '/LiveTv/Channels',
    tags: ['LiveTv'],
    summary: 'Gets available live tv channels.',
    successDescription: 'Available live tv channels returned.',
  })
  .input(
    v.object({
      type: v.optional(ChannelTypeSchema),
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      startIndex: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      isMovie: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isSeries: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isNews: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isKids: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isSports: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      isFavorite: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isLiked: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isDisliked: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      enableImages: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      imageTypeLimit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      enableImageTypes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ImageTypeSchema),
        ),
      ),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ItemFieldsSchema),
        ),
      ),
      enableUserData: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sortBy: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ItemSortBySchema),
        ),
      ),
      sortOrder: v.optional(SortOrderSchema),
      enableFavoriteSorting: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      addCurrentProgram: v.optional(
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
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvChannelsChannelId = os
  .route({
    method: 'GET',
    path: '/LiveTv/Channels/{channelId}',
    tags: ['LiveTv'],
    summary: 'Gets a live tv channel.',
    successDescription: 'Live tv channel returned.',
  })
  .input(
    v.object({
      channelId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(BaseItemDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvGuideInfo = os
  .route({
    method: 'GET',
    path: '/LiveTv/GuideInfo',
    tags: ['LiveTv'],
    summary: 'Get guide info.',
    successDescription: 'Guide info returned.',
  })
  .output(GuideInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvInfo = os
  .route({
    method: 'GET',
    path: '/LiveTv/Info',
    tags: ['LiveTv'],
    summary: 'Gets available live tv services.',
    successDescription: 'Available live tv services returned.',
  })
  .output(LiveTvInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLiveTvListingProviders = os
  .route({
    method: 'POST',
    path: '/LiveTv/ListingProviders',
    tags: ['LiveTv'],
    summary: 'Adds a listings provider.',
    successDescription: 'Created listings provider returned.',
  })
  .input(
    v.object({
      pw: v.optional(v.string()),
      validateListings: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      validateLogin: v.optional(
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
  .output(ListingsProviderInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLiveTvListingProviders = os
  .route({
    method: 'DELETE',
    path: '/LiveTv/ListingProviders',
    tags: ['LiveTv'],
    summary: 'Delete listing provider.',
    successStatus: 204,
    successDescription: 'Listing provider deleted.',
  })
  .input(v.object({ id: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvListingProvidersDefault = os
  .route({
    method: 'GET',
    path: '/LiveTv/ListingProviders/Default',
    tags: ['LiveTv'],
    summary: 'Gets default listings provider info.',
    successDescription: 'Default listings provider info returned.',
  })
  .output(ListingsProviderInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvListingProvidersLineups = os
  .route({
    method: 'GET',
    path: '/LiveTv/ListingProviders/Lineups',
    tags: ['LiveTv'],
    summary: 'Gets available lineups.',
    successDescription: 'Available lineups returned.',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      type: v.optional(v.string()),
      location: v.optional(v.string()),
      country: v.optional(v.string()),
    }),
  )
  .output(v.array(NameIdPairSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvListingProvidersSchedulesDirectCountries = os
  .route({
    method: 'GET',
    path: '/LiveTv/ListingProviders/SchedulesDirect/Countries',
    tags: ['LiveTv'],
    summary: 'Gets available countries.',
    successDescription: 'Available countries returned.',
  })
  .output(v.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvLiveRecordingsRecordingIdStream = os
  .route({
    method: 'GET',
    path: '/LiveTv/LiveRecordings/{recordingId}/stream',
    tags: ['LiveTv'],
    summary: 'Gets a live tv recording stream.',
    successDescription: 'Recording stream returned.',
  })
  .input(v.object({ recordingId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvLiveStreamFilesStreamIdStreamContainer = os
  .route({
    method: 'GET',
    path: '/LiveTv/LiveStreamFiles/{streamId}/stream.{container}',
    tags: ['LiveTv'],
    summary: 'Gets a live tv channel stream.',
    successDescription: 'Stream returned.',
  })
  .input(
    v.object({
      streamId: v.string(),
      container: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvPrograms = os
  .route({
    method: 'GET',
    path: '/LiveTv/Programs',
    tags: ['LiveTv'],
    summary: 'Gets available live tv epgs.',
    successDescription: 'Live tv epgs returned.',
  })
  .input(
    v.object({
      channelIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      minStartDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      hasAired: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isAiring: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      maxStartDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      minEndDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      maxEndDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      isMovie: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isSeries: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isNews: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isKids: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isSports: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      startIndex: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sortBy: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ItemSortBySchema),
        ),
      ),
      sortOrder: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SortOrderSchema),
        ),
      ),
      genres: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      genreIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
      enableImages: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      imageTypeLimit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      enableImageTypes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ImageTypeSchema),
        ),
      ),
      enableUserData: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      seriesTimerId: v.optional(v.string()),
      librarySeriesId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ItemFieldsSchema),
        ),
      ),
      enableTotalRecordCount: v.optional(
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
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLiveTvPrograms = os
  .route({
    method: 'POST',
    path: '/LiveTv/Programs',
    tags: ['LiveTv'],
    summary: 'Gets available live tv epgs.',
    successDescription: 'Live tv epgs returned.',
  })
  .input(v.pipe(GetProgramsDtoSchema, v.description('Get programs dto.')))
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvProgramsProgramId = os
  .route({
    method: 'GET',
    path: '/LiveTv/Programs/{programId}',
    tags: ['LiveTv'],
    summary: 'Gets a live tv program.',
    successDescription: 'Program returned.',
  })
  .input(
    v.object({
      programId: v.string(),
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(BaseItemDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvProgramsRecommended = os
  .route({
    method: 'GET',
    path: '/LiveTv/Programs/Recommended',
    tags: ['LiveTv'],
    summary: 'Gets recommended live tv epgs.',
    successDescription: 'Recommended epgs returned.',
  })
  .input(
    v.object({
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      startIndex: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      isAiring: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      hasAired: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isSeries: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isMovie: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isNews: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isKids: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isSports: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      enableImages: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      imageTypeLimit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      enableImageTypes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ImageTypeSchema),
        ),
      ),
      genreIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ItemFieldsSchema),
        ),
      ),
      enableUserData: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      enableTotalRecordCount: v.optional(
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
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvRecordings = os
  .route({
    method: 'GET',
    path: '/LiveTv/Recordings',
    tags: ['LiveTv'],
    summary: 'Gets live tv recordings.',
    successDescription: 'Live tv recordings returned.',
  })
  .input(
    v.object({
      channelId: v.optional(v.string()),
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      startIndex: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      status: v.optional(RecordingStatusSchema),
      isInProgress: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      seriesTimerId: v.optional(v.string()),
      enableImages: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      imageTypeLimit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      enableImageTypes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ImageTypeSchema),
        ),
      ),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ItemFieldsSchema),
        ),
      ),
      enableUserData: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isMovie: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isSeries: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isKids: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isSports: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isNews: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isLibraryItem: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      enableTotalRecordCount: v.optional(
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
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvRecordingsRecordingId = os
  .route({
    method: 'GET',
    path: '/LiveTv/Recordings/{recordingId}',
    tags: ['LiveTv'],
    summary: 'Gets a live tv recording.',
    successDescription: 'Recording returned.',
  })
  .input(
    v.object({
      recordingId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(BaseItemDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLiveTvRecordingsRecordingId = os
  .route({
    method: 'DELETE',
    path: '/LiveTv/Recordings/{recordingId}',
    tags: ['LiveTv'],
    summary: 'Deletes a live tv recording.',
    successStatus: 204,
    successDescription: 'Recording deleted.',
  })
  .input(
    v.object({
      recordingId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvRecordingsFolders = os
  .route({
    method: 'GET',
    path: '/LiveTv/Recordings/Folders',
    tags: ['LiveTv'],
    summary: 'Gets recording folders.',
    successDescription: 'Recording folders returned.',
  })
  .input(
    v.object({
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvSeriesTimers = os
  .route({
    method: 'GET',
    path: '/LiveTv/SeriesTimers',
    tags: ['LiveTv'],
    summary: 'Gets live tv series timers.',
    successDescription: 'Timers returned.',
  })
  .input(v.object({ sortBy: v.optional(v.string()), sortOrder: v.optional(SortOrderSchema) }))
  .output(SeriesTimerInfoDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLiveTvSeriesTimers = os
  .route({
    method: 'POST',
    path: '/LiveTv/SeriesTimers',
    tags: ['LiveTv'],
    summary: 'Creates a live tv series timer.',
    successStatus: 204,
    successDescription: 'Series timer info created.',
  })
  .input(v.pipe(SeriesTimerInfoDtoSchema, v.description('Class SeriesTimerInfoDto.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvSeriesTimersTimerId = os
  .route({
    method: 'GET',
    path: '/LiveTv/SeriesTimers/{timerId}',
    tags: ['LiveTv'],
    summary: 'Gets a live tv series timer.',
    successDescription: 'Series timer returned.',
  })
  .input(v.object({ timerId: v.string() }))
  .output(SeriesTimerInfoDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLiveTvSeriesTimersTimerId = os
  .route({
    method: 'POST',
    path: '/LiveTv/SeriesTimers/{timerId}',
    tags: ['LiveTv'],
    summary: 'Updates a live tv series timer.',
    successStatus: 204,
    successDescription: 'Series timer updated.',
  })
  .input(v.object({ timerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLiveTvSeriesTimersTimerId = os
  .route({
    method: 'DELETE',
    path: '/LiveTv/SeriesTimers/{timerId}',
    tags: ['LiveTv'],
    summary: 'Cancels a live tv series timer.',
    successStatus: 204,
    successDescription: 'Timer cancelled.',
  })
  .input(v.object({ timerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvTimers = os
  .route({
    method: 'GET',
    path: '/LiveTv/Timers',
    tags: ['LiveTv'],
    summary: 'Gets the live tv timers.',
  })
  .input(
    v.object({
      channelId: v.optional(v.string()),
      seriesTimerId: v.optional(v.string()),
      isActive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isScheduled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(TimerInfoDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLiveTvTimers = os
  .route({
    method: 'POST',
    path: '/LiveTv/Timers',
    tags: ['LiveTv'],
    summary: 'Creates a live tv timer.',
    successStatus: 204,
    successDescription: 'Timer created.',
  })
  .input(TimerInfoDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvTimersTimerId = os
  .route({
    method: 'GET',
    path: '/LiveTv/Timers/{timerId}',
    tags: ['LiveTv'],
    summary: 'Gets a timer.',
    successDescription: 'Timer returned.',
  })
  .input(v.object({ timerId: v.string() }))
  .output(TimerInfoDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLiveTvTimersTimerId = os
  .route({
    method: 'POST',
    path: '/LiveTv/Timers/{timerId}',
    tags: ['LiveTv'],
    summary: 'Updates a live tv timer.',
    successStatus: 204,
    successDescription: 'Timer updated.',
  })
  .input(v.object({ timerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLiveTvTimersTimerId = os
  .route({
    method: 'DELETE',
    path: '/LiveTv/Timers/{timerId}',
    tags: ['LiveTv'],
    summary: 'Cancels a live tv timer.',
    successStatus: 204,
    successDescription: 'Timer deleted.',
  })
  .input(v.object({ timerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvTimersDefaults = os
  .route({
    method: 'GET',
    path: '/LiveTv/Timers/Defaults',
    tags: ['LiveTv'],
    summary: 'Gets the default values for a new timer.',
    successDescription: 'Default values returned.',
  })
  .input(v.object({ programId: v.optional(v.string()) }))
  .output(SeriesTimerInfoDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLiveTvTunerHosts = os
  .route({
    method: 'POST',
    path: '/LiveTv/TunerHosts',
    tags: ['LiveTv'],
    summary: 'Adds a tuner host.',
    successDescription: 'Created tuner host returned.',
  })
  .input(TunerHostInfoSchema)
  .output(TunerHostInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLiveTvTunerHosts = os
  .route({
    method: 'DELETE',
    path: '/LiveTv/TunerHosts',
    tags: ['LiveTv'],
    summary: 'Deletes a tuner host.',
    successStatus: 204,
    successDescription: 'Tuner host deleted.',
  })
  .input(v.object({ id: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvTunerHostsTypes = os
  .route({
    method: 'GET',
    path: '/LiveTv/TunerHosts/Types',
    tags: ['LiveTv'],
    summary: 'Get tuner host types.',
    successDescription: 'Tuner host types returned.',
  })
  .output(v.array(NameIdPairSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLiveTvTunersTunerIdReset = os
  .route({
    method: 'POST',
    path: '/LiveTv/Tuners/{tunerId}/Reset',
    tags: ['LiveTv'],
    summary: 'Resets a tv tuner.',
    successStatus: 204,
    successDescription: 'Tuner reset.',
  })
  .input(v.object({ tunerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvTunersDiscover = os
  .route({
    method: 'GET',
    path: '/LiveTv/Tuners/Discover',
    tags: ['LiveTv'],
    summary: 'Discover tuners.',
    successDescription: 'Tuners returned.',
  })
  .input(
    v.object({
      newDevicesOnly: v.optional(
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
  .output(v.array(TunerHostInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvTunersDiscvover = os
  .route({
    method: 'GET',
    path: '/LiveTv/Tuners/Discvover',
    tags: ['LiveTv'],
    summary: 'Discover tuners.',
    successDescription: 'Tuners returned.',
  })
  .input(
    v.object({
      newDevicesOnly: v.optional(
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
  .output(v.array(TunerHostInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
