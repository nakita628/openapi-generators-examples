import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const LiveTvRouter = t.router({
  getLiveTvChannelMappingOptions: t.procedure
    .input(
      z.object({
        providerId: z.string().nullable().meta({ description: 'Provider id.' }).exactOptional(),
      }),
    )
    .output(ChannelMappingOptionsDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvChannelMappings: t.procedure
    .input(SetChannelMappingDtoSchema)
    .output(TunerChannelMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvChannels: t.procedure
    .input(
      z.object({
        type: ChannelTypeSchema.exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user and attach user data.' })
          .exactOptional(),
        startIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          })
          .exactOptional(),
        isMovie: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter for movies.' })
          .exactOptional(),
        isSeries: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter for series.' })
          .exactOptional(),
        isNews: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter for news.' })
          .exactOptional(),
        isKids: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter for kids.' })
          .exactOptional(),
        isSports: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter for sports.' })
          .exactOptional(),
        limit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' })
          .exactOptional(),
        isFavorite: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter by channels that are favorites, or not.' })
          .exactOptional(),
        isLiked: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter by channels that are liked, or not.' })
          .exactOptional(),
        isDisliked: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter by channels that are disliked, or not.' })
          .exactOptional(),
        enableImages: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' })
          .exactOptional(),
        imageTypeLimit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' })
          .exactOptional(),
        enableImageTypes: z
          .array(ImageTypeSchema)
          .nullable()
          .meta({ description: '"Optional. The image types to include in the output.' })
          .exactOptional(),
        fields: z
          .array(ItemFieldsSchema)
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          })
          .exactOptional(),
        enableUserData: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Include user data.' })
          .exactOptional(),
        sortBy: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Optional. Key to sort by.' })
          .exactOptional(),
        sortOrder: SortOrderSchema.exactOptional(),
        enableFavoriteSorting: z
          .boolean()
          .default(false)
          .meta({
            description: 'Optional. Incorporate favorite and like status into channel sorting.',
          })
          .exactOptional(),
        addCurrentProgram: z
          .boolean()
          .default(true)
          .meta({ description: 'Optional. Adds current program info to each channel.' })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvChannelsChannelId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvGuideInfo: t.procedure.output(GuideInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLiveTvInfo: t.procedure.output(LiveTvInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLiveTvListingProviders: t.procedure
    .input(
      z.object({
        pw: z.string().nullable().meta({ description: 'Password.' }).exactOptional(),
        validateListings: z
          .boolean()
          .default(false)
          .meta({ description: 'Validate listings.' })
          .exactOptional(),
        validateLogin: z
          .boolean()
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvListingProviders: t.procedure
    .input(
      z.object({
        id: z.string().nullable().meta({ description: 'Listing provider id.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvListingProvidersDefault: t.procedure.output(ListingsProviderInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLiveTvListingProvidersLineups: t.procedure
    .input(
      z.object({
        id: z.string().nullable().meta({ description: 'Provider id.' }).exactOptional(),
        type: z.string().nullable().meta({ description: 'Provider type.' }).exactOptional(),
        location: z.string().nullable().meta({ description: 'Location.' }).exactOptional(),
        country: z.string().nullable().meta({ description: 'Country.' }).exactOptional(),
      }),
    )
    .output(z.array(NameIdPairSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvListingProvidersSchedulesDirectCountries: t.procedure.output(z.file()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLiveTvLiveRecordingsRecordingIdStream: t.procedure
    .input(z.object({ recordingId: z.string().meta({ description: 'Recording id.' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvLiveStreamFilesStreamIdStreamContainer: t.procedure
    .input(
      z.object({
        streamId: z.string().meta({ description: 'Stream id.' }),
        container: z.string().meta({ description: 'Container type.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvPrograms: t.procedure
    .input(
      z.object({
        channelIds: z
          .array(z.uuid())
          .nullable()
          .meta({ description: 'The channels to return guide information for.' })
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
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter by programs that have completed airing, or not.' })
          .exactOptional(),
        isAiring: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter by programs that are currently airing, or not.' })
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
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter for movies.' })
          .exactOptional(),
        isSeries: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter for series.' })
          .exactOptional(),
        isNews: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter for news.' })
          .exactOptional(),
        isKids: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter for kids.' })
          .exactOptional(),
        isSports: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter for sports.' })
          .exactOptional(),
        startIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          })
          .exactOptional(),
        limit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' })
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
          .array(z.string())
          .nullable()
          .meta({ description: 'The genres to return guide information for.' })
          .exactOptional(),
        genreIds: z
          .array(z.uuid())
          .nullable()
          .meta({ description: 'The genre ids to return guide information for.' })
          .exactOptional(),
        enableImages: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' })
          .exactOptional(),
        imageTypeLimit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' })
          .exactOptional(),
        enableImageTypes: z
          .array(ImageTypeSchema)
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' })
          .exactOptional(),
        enableUserData: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Include user data.' })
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
          .array(ItemFieldsSchema)
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          })
          .exactOptional(),
        enableTotalRecordCount: z
          .boolean()
          .default(true)
          .meta({ description: 'Retrieve total record count.' })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvPrograms: t.procedure
    .input(GetProgramsDtoSchema)
    .output(BaseItemDtoQueryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvProgramsRecommended: t.procedure
    .input(
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. filter by user id.' })
          .exactOptional(),
        limit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' })
          .exactOptional(),
        isAiring: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter by programs that are currently airing, or not.' })
          .exactOptional(),
        hasAired: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter by programs that have completed airing, or not.' })
          .exactOptional(),
        isSeries: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter for series.' })
          .exactOptional(),
        isMovie: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter for movies.' })
          .exactOptional(),
        isNews: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter for news.' })
          .exactOptional(),
        isKids: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter for kids.' })
          .exactOptional(),
        isSports: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter for sports.' })
          .exactOptional(),
        enableImages: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' })
          .exactOptional(),
        imageTypeLimit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' })
          .exactOptional(),
        enableImageTypes: z
          .array(ImageTypeSchema)
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' })
          .exactOptional(),
        genreIds: z
          .array(z.uuid())
          .nullable()
          .meta({ description: 'The genres to return guide information for.' })
          .exactOptional(),
        fields: z
          .array(ItemFieldsSchema)
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          })
          .exactOptional(),
        enableUserData: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. include user data.' })
          .exactOptional(),
        enableTotalRecordCount: z
          .boolean()
          .default(true)
          .meta({ description: 'Retrieve total record count.' })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvProgramsProgramId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordings: t.procedure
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
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          })
          .exactOptional(),
        limit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' })
          .exactOptional(),
        status: RecordingStatusSchema.exactOptional(),
        isInProgress: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter by recordings that are in progress, or not.' })
          .exactOptional(),
        seriesTimerId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by recordings belonging to a series timer.' })
          .exactOptional(),
        enableImages: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' })
          .exactOptional(),
        imageTypeLimit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' })
          .exactOptional(),
        enableImageTypes: z
          .array(ImageTypeSchema)
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' })
          .exactOptional(),
        fields: z
          .array(ItemFieldsSchema)
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          })
          .exactOptional(),
        enableUserData: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Include user data.' })
          .exactOptional(),
        isMovie: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter for movies.' })
          .exactOptional(),
        isSeries: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter for series.' })
          .exactOptional(),
        isKids: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter for kids.' })
          .exactOptional(),
        isSports: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter for sports.' })
          .exactOptional(),
        isNews: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter for news.' })
          .exactOptional(),
        isLibraryItem: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter for is library item.' })
          .exactOptional(),
        enableTotalRecordCount: z
          .boolean()
          .default(true)
          .meta({ description: 'Optional. Return total record count.' })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordingsFolders: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordingsGroups: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordingsGroupsGroupId: t.procedure
    .input(z.object({ groupId: z.uuid().meta({ description: 'Group id.' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordingsSeries: t.procedure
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
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          })
          .exactOptional(),
        limit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' })
          .exactOptional(),
        status: RecordingStatusSchema.exactOptional(),
        isInProgress: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter by recordings that are in progress, or not.' })
          .exactOptional(),
        seriesTimerId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by recordings belonging to a series timer.' })
          .exactOptional(),
        enableImages: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' })
          .exactOptional(),
        imageTypeLimit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' })
          .exactOptional(),
        enableImageTypes: z
          .array(ImageTypeSchema)
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' })
          .exactOptional(),
        fields: z
          .array(ItemFieldsSchema)
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          })
          .exactOptional(),
        enableUserData: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Include user data.' })
          .exactOptional(),
        enableTotalRecordCount: z
          .boolean()
          .default(true)
          .meta({ description: 'Optional. Return total record count.' })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordingsRecordingId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvRecordingsRecordingId: t.procedure
    .input(z.object({ recordingId: z.uuid().meta({ description: 'Recording id.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvSeriesTimers: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvSeriesTimers: t.procedure.input(SeriesTimerInfoDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLiveTvSeriesTimersTimerId: t.procedure
    .input(z.object({ timerId: z.string().meta({ description: 'Timer id.' }) }))
    .output(SeriesTimerInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvSeriesTimersTimerId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvSeriesTimersTimerId: t.procedure
    .input(z.object({ timerId: z.string().meta({ description: 'Timer id.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTimers: t.procedure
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
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter by timers that are active.' })
          .exactOptional(),
        isScheduled: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter by timers that are scheduled.' })
          .exactOptional(),
      }),
    )
    .output(TimerInfoDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvTimers: t.procedure.input(TimerInfoDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLiveTvTimersDefaults: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTimersTimerId: t.procedure
    .input(z.object({ timerId: z.string().meta({ description: 'Timer id.' }) }))
    .output(TimerInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvTimersTimerId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvTimersTimerId: t.procedure
    .input(z.object({ timerId: z.string().meta({ description: 'Timer id.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvTunerHosts: t.procedure
    .input(TunerHostInfoSchema)
    .output(TunerHostInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvTunerHosts: t.procedure
    .input(
      z.object({
        id: z.string().nullable().meta({ description: 'Tuner host id.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTunerHostsTypes: t.procedure.output(z.array(NameIdPairSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLiveTvTunersDiscover: t.procedure
    .input(
      z.object({
        newDevicesOnly: z
          .boolean()
          .default(false)
          .meta({ description: 'Only discover new tuners.' })
          .exactOptional(),
      }),
    )
    .output(z.array(TunerHostInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTunersDiscvover: t.procedure
    .input(
      z.object({
        newDevicesOnly: z
          .boolean()
          .default(false)
          .meta({ description: 'Only discover new tuners.' })
          .exactOptional(),
      }),
    )
    .output(z.array(TunerHostInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvTunersTunerIdReset: t.procedure
    .input(z.object({ tunerId: z.string().meta({ description: 'Tuner id.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
