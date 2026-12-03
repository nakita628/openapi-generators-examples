import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ providerId: z.string().exactOptional() }))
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
  .input(SetChannelMappingDtoSchema.meta({ description: 'Set channel mapping dto.' }))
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
    z.object({
      type: ChannelTypeSchema.exactOptional(),
      userId: z.uuid().exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      isMovie: z.stringbool().exactOptional(),
      isSeries: z.stringbool().exactOptional(),
      isNews: z.stringbool().exactOptional(),
      isKids: z.stringbool().exactOptional(),
      isSports: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      isFavorite: z.stringbool().exactOptional(),
      isLiked: z.stringbool().exactOptional(),
      isDisliked: z.stringbool().exactOptional(),
      enableImages: z.stringbool().exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ImageTypeSchema),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemFieldsSchema),
        )
        .exactOptional(),
      enableUserData: z.stringbool().exactOptional(),
      sortBy: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemSortBySchema),
        )
        .exactOptional(),
      sortOrder: SortOrderSchema.exactOptional(),
      enableFavoriteSorting: z.stringbool().default(false).exactOptional(),
      addCurrentProgram: z.stringbool().default(true).exactOptional(),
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
  .input(z.object({ channelId: z.uuid(), userId: z.uuid().exactOptional() }))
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
    z.object({
      pw: z.string().exactOptional(),
      validateListings: z.stringbool().default(false).exactOptional(),
      validateLogin: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ id: z.string().exactOptional() }))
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
    z.object({
      id: z.string().exactOptional(),
      type: z.string().exactOptional(),
      location: z.string().exactOptional(),
      country: z.string().exactOptional(),
    }),
  )
  .output(z.array(NameIdPairSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvListingProvidersSchedulesDirectCountries = os
  .route({
    method: 'GET',
    path: '/LiveTv/ListingProviders/SchedulesDirect/Countries',
    tags: ['LiveTv'],
    summary: 'Gets available countries.',
    successDescription: 'Available countries returned.',
  })
  .output(z.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvLiveRecordingsRecordingIdStream = os
  .route({
    method: 'GET',
    path: '/LiveTv/LiveRecordings/{recordingId}/stream',
    tags: ['LiveTv'],
    summary: 'Gets a live tv recording stream.',
    successDescription: 'Recording stream returned.',
  })
  .input(z.object({ recordingId: z.string() }))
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
    z.object({ streamId: z.string(), container: z.string().regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/) }),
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
    z.object({
      channelIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      userId: z.uuid().exactOptional(),
      minStartDate: z.iso.datetime({ offset: true }).exactOptional(),
      hasAired: z.stringbool().exactOptional(),
      isAiring: z.stringbool().exactOptional(),
      maxStartDate: z.iso.datetime({ offset: true }).exactOptional(),
      minEndDate: z.iso.datetime({ offset: true }).exactOptional(),
      maxEndDate: z.iso.datetime({ offset: true }).exactOptional(),
      isMovie: z.stringbool().exactOptional(),
      isSeries: z.stringbool().exactOptional(),
      isNews: z.stringbool().exactOptional(),
      isKids: z.stringbool().exactOptional(),
      isSports: z.stringbool().exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sortBy: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemSortBySchema),
        )
        .exactOptional(),
      sortOrder: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SortOrderSchema),
        )
        .exactOptional(),
      genres: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      genreIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      enableImages: z.stringbool().exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ImageTypeSchema),
        )
        .exactOptional(),
      enableUserData: z.stringbool().exactOptional(),
      seriesTimerId: z.string().exactOptional(),
      librarySeriesId: z.uuid().exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemFieldsSchema),
        )
        .exactOptional(),
      enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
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
  .input(GetProgramsDtoSchema.meta({ description: 'Get programs dto.' }))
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
  .input(z.object({ programId: z.string(), userId: z.uuid().exactOptional() }))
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
    z.object({
      userId: z.uuid().exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      isAiring: z.stringbool().exactOptional(),
      hasAired: z.stringbool().exactOptional(),
      isSeries: z.stringbool().exactOptional(),
      isMovie: z.stringbool().exactOptional(),
      isNews: z.stringbool().exactOptional(),
      isKids: z.stringbool().exactOptional(),
      isSports: z.stringbool().exactOptional(),
      enableImages: z.stringbool().exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ImageTypeSchema),
        )
        .exactOptional(),
      genreIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemFieldsSchema),
        )
        .exactOptional(),
      enableUserData: z.stringbool().exactOptional(),
      enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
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
    z.object({
      channelId: z.string().exactOptional(),
      userId: z.uuid().exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      status: RecordingStatusSchema.exactOptional(),
      isInProgress: z.stringbool().exactOptional(),
      seriesTimerId: z.string().exactOptional(),
      enableImages: z.stringbool().exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ImageTypeSchema),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemFieldsSchema),
        )
        .exactOptional(),
      enableUserData: z.stringbool().exactOptional(),
      isMovie: z.stringbool().exactOptional(),
      isSeries: z.stringbool().exactOptional(),
      isKids: z.stringbool().exactOptional(),
      isSports: z.stringbool().exactOptional(),
      isNews: z.stringbool().exactOptional(),
      isLibraryItem: z.stringbool().exactOptional(),
      enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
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
  .input(z.object({ recordingId: z.uuid(), userId: z.uuid().exactOptional() }))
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
  .input(z.object({ recordingId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvRecordingsFolders = os
  .route({
    method: 'GET',
    path: '/LiveTv/Recordings/Folders',
    tags: ['LiveTv'],
    summary: 'Gets recording folders.',
    successDescription: 'Recording folders returned.',
  })
  .input(z.object({ userId: z.uuid().exactOptional() }))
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
  .input(
    z.object({ sortBy: z.string().exactOptional(), sortOrder: SortOrderSchema.exactOptional() }),
  )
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
  .input(SeriesTimerInfoDtoSchema.meta({ description: 'Class SeriesTimerInfoDto.' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvSeriesTimersTimerId = os
  .route({
    method: 'GET',
    path: '/LiveTv/SeriesTimers/{timerId}',
    tags: ['LiveTv'],
    summary: 'Gets a live tv series timer.',
    successDescription: 'Series timer returned.',
  })
  .input(z.object({ timerId: z.string() }))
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
  .input(z.object({ timerId: z.string() }))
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
  .input(z.object({ timerId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvTimers = os
  .route({
    method: 'GET',
    path: '/LiveTv/Timers',
    tags: ['LiveTv'],
    summary: 'Gets the live tv timers.',
  })
  .input(
    z.object({
      channelId: z.string().exactOptional(),
      seriesTimerId: z.string().exactOptional(),
      isActive: z.stringbool().exactOptional(),
      isScheduled: z.stringbool().exactOptional(),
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
  .input(z.object({ timerId: z.string() }))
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
  .input(z.object({ timerId: z.string() }))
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
  .input(z.object({ timerId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvTimersDefaults = os
  .route({
    method: 'GET',
    path: '/LiveTv/Timers/Defaults',
    tags: ['LiveTv'],
    summary: 'Gets the default values for a new timer.',
    successDescription: 'Default values returned.',
  })
  .input(z.object({ programId: z.string().exactOptional() }))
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
  .input(z.object({ id: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvTunerHostsTypes = os
  .route({
    method: 'GET',
    path: '/LiveTv/TunerHosts/Types',
    tags: ['LiveTv'],
    summary: 'Get tuner host types.',
    successDescription: 'Tuner host types returned.',
  })
  .output(z.array(NameIdPairSchema))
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
  .input(z.object({ tunerId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvTunersDiscover = os
  .route({
    method: 'GET',
    path: '/LiveTv/Tuners/Discover',
    tags: ['LiveTv'],
    summary: 'Discover tuners.',
    successDescription: 'Tuners returned.',
  })
  .input(z.object({ newDevicesOnly: z.stringbool().default(false).exactOptional() }))
  .output(z.array(TunerHostInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvTunersDiscvover = os
  .route({
    method: 'GET',
    path: '/LiveTv/Tuners/Discvover',
    tags: ['LiveTv'],
    summary: 'Discover tuners.',
    successDescription: 'Tuners returned.',
  })
  .input(z.object({ newDevicesOnly: z.stringbool().default(false).exactOptional() }))
  .output(z.array(TunerHostInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
