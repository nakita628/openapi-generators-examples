import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  ChannelMappingOptionsDtoSchema,
  ChannelTypeSchema,
  DayOfWeekSchema,
  DayPatternSchema,
  GetProgramsDtoSchema,
  GuideInfoSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  KeepUntilSchema,
  ListingsProviderInfoSchema,
  LiveTvInfoSchema,
  NameIdPairSchema,
  NameValuePairSchema,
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
  .input(
    z.object({
      providerId: z.string().nullable().meta({ description: 'Provider id.' }).exactOptional(),
    }),
  )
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
  .input(SetChannelMappingDtoSchema)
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
      userId: z
        .uuid()
        .nullable()
        .meta({ description: 'Optional. Filter by user and attach user data.' })
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({
              description:
                'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            }),
        )
        .exactOptional(),
      isMovie: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Filter for movies.' }),
        )
        .exactOptional(),
      isSeries: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Filter for series.' }),
        )
        .exactOptional(),
      isNews: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Filter for news.' }),
        )
        .exactOptional(),
      isKids: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Filter for kids.' }),
        )
        .exactOptional(),
      isSports: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Filter for sports.' }),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. The maximum number of records to return.' }),
        )
        .exactOptional(),
      isFavorite: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional. Filter by channels that are favorites, or not.' }),
        )
        .exactOptional(),
      isLiked: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional. Filter by channels that are liked, or not.' }),
        )
        .exactOptional(),
      isDisliked: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional. Filter by channels that are disliked, or not.' }),
        )
        .exactOptional(),
      enableImages: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional. Include image information in output.' }),
        )
        .exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. The max number of images to return, per image type.' }),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ImageTypeSchema),
            )
            .nullable()
            .meta({ description: '"Optional. The image types to include in the output.' }),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ItemFieldsSchema),
            )
            .nullable()
            .meta({
              description:
                'Optional. Specify additional fields of information to return in the output.',
            }),
        )
        .exactOptional(),
      enableUserData: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
        )
        .exactOptional(),
      sortBy: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({ description: 'Optional. Key to sort by.' }),
        )
        .exactOptional(),
      sortOrder: SortOrderSchema.exactOptional(),
      enableFavoriteSorting: z
        .stringbool()
        .default(false)
        .meta({
          description: 'Optional. Incorporate favorite and like status into channel sorting.',
        })
        .exactOptional(),
      addCurrentProgram: z
        .stringbool()
        .default(true)
        .meta({ description: 'Optional. Adds current program info to each channel.' })
        .exactOptional(),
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
    z.object({
      channelId: z.uuid().meta({ description: 'Channel id.' }),
      userId: z
        .uuid()
        .nullable()
        .meta({ description: 'Optional. Attach user data.' })
        .exactOptional(),
    }),
  )
  .output(BaseItemDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvGuideInfo = os
  .route({
    method: 'GET',
    path: '/LiveTv/GuideInfo',
    tags: ['LiveTv'],
    summary: 'Get guid info.',
    successDescription: 'Guid info returned.',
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
      pw: z.string().nullable().meta({ description: 'Password.' }).exactOptional(),
      validateListings: z
        .stringbool()
        .default(false)
        .meta({ description: 'Validate listings.' })
        .exactOptional(),
      validateLogin: z
        .stringbool()
        .default(false)
        .meta({ description: 'Validate login.' })
        .exactOptional(),
      ChannelMappings: z.array(NameValuePairSchema).nullable().exactOptional(),
      Country: z.string().nullable().exactOptional(),
      EnableAllTuners: z.boolean().exactOptional(),
      EnabledTuners: z.array(z.string()).nullable().exactOptional(),
      Id: z.string().nullable().exactOptional(),
      KidsCategories: z.array(z.string()).nullable().exactOptional(),
      ListingsId: z.string().nullable().exactOptional(),
      MovieCategories: z.array(z.string()).nullable().exactOptional(),
      MoviePrefix: z.string().nullable().exactOptional(),
      NewsCategories: z.array(z.string()).nullable().exactOptional(),
      Password: z.string().nullable().exactOptional(),
      Path: z.string().nullable().exactOptional(),
      PreferredLanguage: z.string().nullable().exactOptional(),
      SportsCategories: z.array(z.string()).nullable().exactOptional(),
      Type: z.string().nullable().exactOptional(),
      UserAgent: z.string().nullable().exactOptional(),
      Username: z.string().nullable().exactOptional(),
      ZipCode: z.string().nullable().exactOptional(),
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
  .input(
    z.object({
      id: z.string().nullable().meta({ description: 'Listing provider id.' }).exactOptional(),
    }),
  )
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
      id: z.string().nullable().meta({ description: 'Provider id.' }).exactOptional(),
      type: z.string().nullable().meta({ description: 'Provider type.' }).exactOptional(),
      location: z.string().nullable().meta({ description: 'Location.' }).exactOptional(),
      country: z.string().nullable().meta({ description: 'Country.' }).exactOptional(),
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
  .input(z.object({ recordingId: z.string().meta({ description: 'Recording id.' }) }))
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
    z.object({
      streamId: z.string().meta({ description: 'Stream id.' }),
      container: z.string().meta({ description: 'Container type.' }),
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
    z.object({
      channelIds: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()),
            )
            .nullable()
            .meta({ description: 'The channels to return guide information for.' }),
        )
        .exactOptional(),
      userId: z
        .uuid()
        .nullable()
        .meta({ description: 'Optional. Filter by user id.' })
        .exactOptional(),
      minStartDate: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ description: 'Optional. The minimum premiere start date.' })
        .exactOptional(),
      hasAired: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({
              description: 'Optional. Filter by programs that have completed airing, or not.',
            }),
        )
        .exactOptional(),
      isAiring: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({
              description: 'Optional. Filter by programs that are currently airing, or not.',
            }),
        )
        .exactOptional(),
      maxStartDate: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ description: 'Optional. The maximum premiere start date.' })
        .exactOptional(),
      minEndDate: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ description: 'Optional. The minimum premiere end date.' })
        .exactOptional(),
      maxEndDate: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ description: 'Optional. The maximum premiere end date.' })
        .exactOptional(),
      isMovie: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Filter for movies.' }),
        )
        .exactOptional(),
      isSeries: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Filter for series.' }),
        )
        .exactOptional(),
      isNews: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Filter for news.' }),
        )
        .exactOptional(),
      isKids: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Filter for kids.' }),
        )
        .exactOptional(),
      isSports: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Filter for sports.' }),
        )
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({
              description:
                'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            }),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. The maximum number of records to return.' }),
        )
        .exactOptional(),
      sortBy: z
        .string()
        .nullable()
        .meta({
          description:
            'Optional. Specify one or more sort orders, comma delimited. Options: Name, StartDate.',
        })
        .exactOptional(),
      sortOrder: z
        .string()
        .nullable()
        .meta({ description: 'Sort Order - Ascending,Descending.' })
        .exactOptional(),
      genres: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({ description: 'The genres to return guide information for.' }),
        )
        .exactOptional(),
      genreIds: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()),
            )
            .nullable()
            .meta({ description: 'The genre ids to return guide information for.' }),
        )
        .exactOptional(),
      enableImages: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional. Include image information in output.' }),
        )
        .exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. The max number of images to return, per image type.' }),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ImageTypeSchema),
            )
            .nullable()
            .meta({ description: 'Optional. The image types to include in the output.' }),
        )
        .exactOptional(),
      enableUserData: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
        )
        .exactOptional(),
      seriesTimerId: z
        .string()
        .nullable()
        .meta({ description: 'Optional. Filter by series timer id.' })
        .exactOptional(),
      librarySeriesId: z
        .uuid()
        .nullable()
        .meta({ description: 'Optional. Filter by library series id.' })
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ItemFieldsSchema),
            )
            .nullable()
            .meta({
              description:
                'Optional. Specify additional fields of information to return in the output.',
            }),
        )
        .exactOptional(),
      enableTotalRecordCount: z
        .stringbool()
        .default(true)
        .meta({ description: 'Retrieve total record count.' })
        .exactOptional(),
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
  .input(GetProgramsDtoSchema)
  .output(BaseItemDtoQueryResultSchema)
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
      userId: z
        .uuid()
        .nullable()
        .meta({ description: 'Optional. filter by user id.' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. The maximum number of records to return.' }),
        )
        .exactOptional(),
      isAiring: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({
              description: 'Optional. Filter by programs that are currently airing, or not.',
            }),
        )
        .exactOptional(),
      hasAired: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({
              description: 'Optional. Filter by programs that have completed airing, or not.',
            }),
        )
        .exactOptional(),
      isSeries: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Filter for series.' }),
        )
        .exactOptional(),
      isMovie: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Filter for movies.' }),
        )
        .exactOptional(),
      isNews: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Filter for news.' }),
        )
        .exactOptional(),
      isKids: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Filter for kids.' }),
        )
        .exactOptional(),
      isSports: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Filter for sports.' }),
        )
        .exactOptional(),
      enableImages: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional. Include image information in output.' }),
        )
        .exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. The max number of images to return, per image type.' }),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ImageTypeSchema),
            )
            .nullable()
            .meta({ description: 'Optional. The image types to include in the output.' }),
        )
        .exactOptional(),
      genreIds: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()),
            )
            .nullable()
            .meta({ description: 'The genres to return guide information for.' }),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ItemFieldsSchema),
            )
            .nullable()
            .meta({
              description:
                'Optional. Specify additional fields of information to return in the output.',
            }),
        )
        .exactOptional(),
      enableUserData: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. include user data.' }),
        )
        .exactOptional(),
      enableTotalRecordCount: z
        .stringbool()
        .default(true)
        .meta({ description: 'Retrieve total record count.' })
        .exactOptional(),
    }),
  )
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
    z.object({
      programId: z.string().meta({ description: 'Program id.' }),
      userId: z
        .uuid()
        .nullable()
        .meta({ description: 'Optional. Attach user data.' })
        .exactOptional(),
    }),
  )
  .output(BaseItemDtoSchema)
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
      channelId: z
        .string()
        .nullable()
        .meta({ description: 'Optional. Filter by channel id.' })
        .exactOptional(),
      userId: z
        .uuid()
        .nullable()
        .meta({ description: 'Optional. Filter by user and attach user data.' })
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({
              description:
                'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            }),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. The maximum number of records to return.' }),
        )
        .exactOptional(),
      status: RecordingStatusSchema.exactOptional(),
      isInProgress: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional. Filter by recordings that are in progress, or not.' }),
        )
        .exactOptional(),
      seriesTimerId: z
        .string()
        .nullable()
        .meta({ description: 'Optional. Filter by recordings belonging to a series timer.' })
        .exactOptional(),
      enableImages: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional. Include image information in output.' }),
        )
        .exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. The max number of images to return, per image type.' }),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ImageTypeSchema),
            )
            .nullable()
            .meta({ description: 'Optional. The image types to include in the output.' }),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ItemFieldsSchema),
            )
            .nullable()
            .meta({
              description:
                'Optional. Specify additional fields of information to return in the output.',
            }),
        )
        .exactOptional(),
      enableUserData: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
        )
        .exactOptional(),
      isMovie: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Filter for movies.' }),
        )
        .exactOptional(),
      isSeries: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Filter for series.' }),
        )
        .exactOptional(),
      isKids: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Filter for kids.' }),
        )
        .exactOptional(),
      isSports: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Filter for sports.' }),
        )
        .exactOptional(),
      isNews: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Filter for news.' }),
        )
        .exactOptional(),
      isLibraryItem: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Filter for is library item.' }),
        )
        .exactOptional(),
      enableTotalRecordCount: z
        .stringbool()
        .default(true)
        .meta({ description: 'Optional. Return total record count.' })
        .exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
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
    z.object({
      userId: z
        .uuid()
        .nullable()
        .meta({ description: 'Optional. Filter by user and attach user data.' })
        .exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvRecordingsGroups = os
  .route({
    method: 'GET',
    path: '/LiveTv/Recordings/Groups',
    tags: ['LiveTv'],
    summary: 'Gets live tv recording groups.',
    deprecated: true,
    successDescription: 'Recording groups returned.',
  })
  .input(
    z.object({
      userId: z
        .uuid()
        .nullable()
        .meta({ description: 'Optional. Filter by user and attach user data.' })
        .exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvRecordingsGroupsGroupId = os
  .route({
    method: 'GET',
    path: '/LiveTv/Recordings/Groups/{groupId}',
    tags: ['LiveTv'],
    summary: 'Get recording group.',
    deprecated: true,
  })
  .input(z.object({ groupId: z.uuid().meta({ description: 'Group id.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvRecordingsSeries = os
  .route({
    method: 'GET',
    path: '/LiveTv/Recordings/Series',
    tags: ['LiveTv'],
    summary: 'Gets live tv recording series.',
    deprecated: true,
    successDescription: 'Live tv recordings returned.',
  })
  .input(
    z.object({
      channelId: z
        .string()
        .nullable()
        .meta({ description: 'Optional. Filter by channel id.' })
        .exactOptional(),
      userId: z
        .uuid()
        .nullable()
        .meta({ description: 'Optional. Filter by user and attach user data.' })
        .exactOptional(),
      groupId: z
        .string()
        .nullable()
        .meta({ description: 'Optional. Filter by recording group.' })
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({
              description:
                'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            }),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. The maximum number of records to return.' }),
        )
        .exactOptional(),
      status: RecordingStatusSchema.exactOptional(),
      isInProgress: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional. Filter by recordings that are in progress, or not.' }),
        )
        .exactOptional(),
      seriesTimerId: z
        .string()
        .nullable()
        .meta({ description: 'Optional. Filter by recordings belonging to a series timer.' })
        .exactOptional(),
      enableImages: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional. Include image information in output.' }),
        )
        .exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. The max number of images to return, per image type.' }),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ImageTypeSchema),
            )
            .nullable()
            .meta({ description: 'Optional. The image types to include in the output.' }),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ItemFieldsSchema),
            )
            .nullable()
            .meta({
              description:
                'Optional. Specify additional fields of information to return in the output.',
            }),
        )
        .exactOptional(),
      enableUserData: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
        )
        .exactOptional(),
      enableTotalRecordCount: z
        .stringbool()
        .default(true)
        .meta({ description: 'Optional. Return total record count.' })
        .exactOptional(),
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
    z.object({
      recordingId: z.uuid().meta({ description: 'Recording id.' }),
      userId: z
        .uuid()
        .nullable()
        .meta({ description: 'Optional. Attach user data.' })
        .exactOptional(),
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
  .input(z.object({ recordingId: z.uuid().meta({ description: 'Recording id.' }) }))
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
    z.object({
      sortBy: z
        .string()
        .nullable()
        .meta({ description: 'Optional. Sort by SortName or Priority.' })
        .exactOptional(),
      sortOrder: SortOrderSchema.exactOptional(),
    }),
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
  .input(SeriesTimerInfoDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvSeriesTimersTimerId = os
  .route({
    method: 'GET',
    path: '/LiveTv/SeriesTimers/{timerId}',
    tags: ['LiveTv'],
    summary: 'Gets a live tv series timer.',
    successDescription: 'Series timer returned.',
  })
  .input(z.object({ timerId: z.string().meta({ description: 'Timer id.' }) }))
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
  .input(
    z.object({
      timerId: z.string().meta({ description: 'Timer id.' }),
      ChannelId: z.uuid().meta({ description: 'ChannelId of the recording.' }).exactOptional(),
      ChannelName: z
        .string()
        .nullable()
        .meta({ description: 'ChannelName of the recording.' })
        .exactOptional(),
      ChannelPrimaryImageTag: z.string().nullable().exactOptional(),
      DayPattern: DayPatternSchema.exactOptional(),
      Days: z
        .array(DayOfWeekSchema)
        .nullable()
        .meta({ description: 'Gets or sets the days.' })
        .exactOptional(),
      EndDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The end date of the recording, in UTC.' })
        .exactOptional(),
      ExternalChannelId: z
        .string()
        .nullable()
        .meta({ description: 'Gets or sets the external channel identifier.' })
        .exactOptional(),
      ExternalId: z
        .string()
        .nullable()
        .meta({ description: 'Gets or sets the external identifier.' })
        .exactOptional(),
      ExternalProgramId: z
        .string()
        .nullable()
        .meta({ description: 'Gets or sets the external program identifier.' })
        .exactOptional(),
      Id: z.string().nullable().meta({ description: 'Id of the recording.' }).exactOptional(),
      ImageTags: z
        .record(z.string(), z.string())
        .nullable()
        .meta({ description: 'Gets or sets the image tags.' })
        .exactOptional(),
      IsPostPaddingRequired: z
        .boolean()
        .meta({
          description:
            'Gets or sets a value indicating whether this instance is post padding required.',
        })
        .exactOptional(),
      IsPrePaddingRequired: z
        .boolean()
        .meta({
          description:
            'Gets or sets a value indicating whether this instance is pre padding required.',
        })
        .exactOptional(),
      KeepUntil: KeepUntilSchema.exactOptional(),
      KeepUpTo: z.int32().exactOptional(),
      Name: z.string().nullable().meta({ description: 'Name of the recording.' }).exactOptional(),
      Overview: z
        .string()
        .nullable()
        .meta({ description: 'Description of the recording.' })
        .exactOptional(),
      ParentBackdropImageTags: z
        .array(z.string())
        .nullable()
        .meta({ description: 'Gets or sets the parent backdrop image tags.' })
        .exactOptional(),
      ParentBackdropItemId: z
        .string()
        .nullable()
        .meta({
          description:
            'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
        })
        .exactOptional(),
      ParentPrimaryImageItemId: z
        .string()
        .nullable()
        .meta({ description: 'Gets or sets the parent primary image item identifier.' })
        .exactOptional(),
      ParentPrimaryImageTag: z
        .string()
        .nullable()
        .meta({ description: 'Gets or sets the parent primary image tag.' })
        .exactOptional(),
      ParentThumbImageTag: z
        .string()
        .nullable()
        .meta({ description: 'Gets or sets the parent thumb image tag.' })
        .exactOptional(),
      ParentThumbItemId: z
        .string()
        .nullable()
        .meta({ description: 'Gets or sets the parent thumb item id.' })
        .exactOptional(),
      PostPaddingSeconds: z
        .int32()
        .meta({ description: 'Gets or sets the post padding seconds.' })
        .exactOptional(),
      PrePaddingSeconds: z
        .int32()
        .meta({ description: 'Gets or sets the pre padding seconds.' })
        .exactOptional(),
      Priority: z.int32().meta({ description: 'Gets or sets the priority.' }).exactOptional(),
      ProgramId: z
        .string()
        .nullable()
        .meta({ description: 'Gets or sets the program identifier.' })
        .exactOptional(),
      RecordAnyChannel: z
        .boolean()
        .meta({ description: 'Gets or sets a value indicating whether [record any channel].' })
        .exactOptional(),
      RecordAnyTime: z
        .boolean()
        .meta({ description: 'Gets or sets a value indicating whether [record any time].' })
        .exactOptional(),
      RecordNewOnly: z
        .boolean()
        .meta({ description: 'Gets or sets a value indicating whether [record new only].' })
        .exactOptional(),
      ServerId: z
        .string()
        .nullable()
        .meta({ description: 'Gets or sets the server identifier.' })
        .exactOptional(),
      ServiceName: z
        .string()
        .nullable()
        .meta({ description: 'Gets or sets the name of the service.' })
        .exactOptional(),
      SkipEpisodesInLibrary: z.boolean().exactOptional(),
      StartDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The start date of the recording, in UTC.' })
        .exactOptional(),
      Type: z.string().nullable().exactOptional(),
    }),
  )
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
  .input(z.object({ timerId: z.string().meta({ description: 'Timer id.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvTimers = os
  .route({
    method: 'GET',
    path: '/LiveTv/Timers',
    tags: ['LiveTv'],
    summary: 'Gets the live tv timers.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelId: z
        .string()
        .nullable()
        .meta({ description: 'Optional. Filter by channel id.' })
        .exactOptional(),
      seriesTimerId: z
        .string()
        .nullable()
        .meta({ description: 'Optional. Filter by timers belonging to a series timer.' })
        .exactOptional(),
      isActive: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional. Filter by timers that are active.' }),
        )
        .exactOptional(),
      isScheduled: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional. Filter by timers that are scheduled.' }),
        )
        .exactOptional(),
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

export const getLiveTvTimersDefaults = os
  .route({
    method: 'GET',
    path: '/LiveTv/Timers/Defaults',
    tags: ['LiveTv'],
    summary: 'Gets the default values for a new timer.',
    successDescription: 'Default values returned.',
  })
  .input(
    z.object({
      programId: z
        .string()
        .nullable()
        .meta({ description: 'Optional. To attach default values based on a program.' })
        .exactOptional(),
    }),
  )
  .output(SeriesTimerInfoDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvTimersTimerId = os
  .route({
    method: 'GET',
    path: '/LiveTv/Timers/{timerId}',
    tags: ['LiveTv'],
    summary: 'Gets a timer.',
    successDescription: 'Timer returned.',
  })
  .input(z.object({ timerId: z.string().meta({ description: 'Timer id.' }) }))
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
  .input(
    z.object({
      timerId: z.string().meta({ description: 'Timer id.' }),
      ChannelId: z.uuid().meta({ description: 'ChannelId of the recording.' }).exactOptional(),
      ChannelName: z
        .string()
        .nullable()
        .meta({ description: 'ChannelName of the recording.' })
        .exactOptional(),
      ChannelPrimaryImageTag: z.string().nullable().exactOptional(),
      EndDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The end date of the recording, in UTC.' })
        .exactOptional(),
      ExternalChannelId: z
        .string()
        .nullable()
        .meta({ description: 'Gets or sets the external channel identifier.' })
        .exactOptional(),
      ExternalId: z
        .string()
        .nullable()
        .meta({ description: 'Gets or sets the external identifier.' })
        .exactOptional(),
      ExternalProgramId: z
        .string()
        .nullable()
        .meta({ description: 'Gets or sets the external program identifier.' })
        .exactOptional(),
      ExternalSeriesTimerId: z
        .string()
        .nullable()
        .meta({ description: 'Gets or sets the external series timer identifier.' })
        .exactOptional(),
      Id: z.string().nullable().meta({ description: 'Id of the recording.' }).exactOptional(),
      IsPostPaddingRequired: z
        .boolean()
        .meta({
          description:
            'Gets or sets a value indicating whether this instance is post padding required.',
        })
        .exactOptional(),
      IsPrePaddingRequired: z
        .boolean()
        .meta({
          description:
            'Gets or sets a value indicating whether this instance is pre padding required.',
        })
        .exactOptional(),
      KeepUntil: KeepUntilSchema.exactOptional(),
      Name: z.string().nullable().meta({ description: 'Name of the recording.' }).exactOptional(),
      Overview: z
        .string()
        .nullable()
        .meta({ description: 'Description of the recording.' })
        .exactOptional(),
      ParentBackdropImageTags: z
        .array(z.string())
        .nullable()
        .meta({ description: 'Gets or sets the parent backdrop image tags.' })
        .exactOptional(),
      ParentBackdropItemId: z
        .string()
        .nullable()
        .meta({
          description:
            'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
        })
        .exactOptional(),
      PostPaddingSeconds: z
        .int32()
        .meta({ description: 'Gets or sets the post padding seconds.' })
        .exactOptional(),
      PrePaddingSeconds: z
        .int32()
        .meta({ description: 'Gets or sets the pre padding seconds.' })
        .exactOptional(),
      Priority: z.int32().meta({ description: 'Gets or sets the priority.' }).exactOptional(),
      ProgramId: z
        .string()
        .nullable()
        .meta({ description: 'Gets or sets the program identifier.' })
        .exactOptional(),
      ProgramInfo: BaseItemDtoSchema.exactOptional(),
      RunTimeTicks: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .nullable()
        .meta({ description: 'Gets or sets the run time ticks.' })
        .exactOptional(),
      SeriesTimerId: z
        .string()
        .nullable()
        .meta({ description: 'Gets or sets the series timer identifier.' })
        .exactOptional(),
      ServerId: z
        .string()
        .nullable()
        .meta({ description: 'Gets or sets the server identifier.' })
        .exactOptional(),
      ServiceName: z
        .string()
        .nullable()
        .meta({ description: 'Gets or sets the name of the service.' })
        .exactOptional(),
      StartDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The start date of the recording, in UTC.' })
        .exactOptional(),
      Status: RecordingStatusSchema.exactOptional(),
      Type: z.string().nullable().exactOptional(),
    }),
  )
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
  .input(z.object({ timerId: z.string().meta({ description: 'Timer id.' }) }))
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
  .input(
    z.object({ id: z.string().nullable().meta({ description: 'Tuner host id.' }).exactOptional() }),
  )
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

export const getLiveTvTunersDiscover = os
  .route({
    method: 'GET',
    path: '/LiveTv/Tuners/Discover',
    tags: ['LiveTv'],
    summary: 'Discover tuners.',
    successDescription: 'Tuners returned.',
  })
  .input(
    z.object({
      newDevicesOnly: z
        .stringbool()
        .default(false)
        .meta({ description: 'Only discover new tuners.' })
        .exactOptional(),
    }),
  )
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
  .input(
    z.object({
      newDevicesOnly: z
        .stringbool()
        .default(false)
        .meta({ description: 'Only discover new tuners.' })
        .exactOptional(),
    }),
  )
  .output(z.array(TunerHostInfoSchema))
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
  .input(z.object({ tunerId: z.string().meta({ description: 'Tuner id.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
