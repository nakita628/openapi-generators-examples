import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const LiveTvRouter = t.router({
  getLiveTvChannelMappingOptions: t.procedure
    .input(z.object({ providerId: z.string().exactOptional() }))
    .output(ChannelMappingOptionsDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvChannelMappings: t.procedure
    .input(SetChannelMappingDtoSchema.meta({ description: 'Set channel mapping dto.' }))
    .output(TunerChannelMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvChannels: t.procedure
    .input(
      z.object({
        type: ChannelTypeSchema.exactOptional(),
        userId: z.uuid().exactOptional(),
        startIndex: z.int32().exactOptional(),
        isMovie: z.boolean().exactOptional(),
        isSeries: z.boolean().exactOptional(),
        isNews: z.boolean().exactOptional(),
        isKids: z.boolean().exactOptional(),
        isSports: z.boolean().exactOptional(),
        limit: z.int32().exactOptional(),
        isFavorite: z.boolean().exactOptional(),
        isLiked: z.boolean().exactOptional(),
        isDisliked: z.boolean().exactOptional(),
        enableImages: z.boolean().exactOptional(),
        imageTypeLimit: z.int32().exactOptional(),
        enableImageTypes: z.array(ImageTypeSchema).exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
        enableUserData: z.boolean().exactOptional(),
        sortBy: z.array(ItemSortBySchema).exactOptional(),
        sortOrder: SortOrderSchema.exactOptional(),
        enableFavoriteSorting: z.boolean().default(false).exactOptional(),
        addCurrentProgram: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvChannelsChannelId: t.procedure
    .input(z.object({ channelId: z.uuid(), userId: z.uuid().exactOptional() }))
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
        pw: z.string().exactOptional(),
        validateListings: z.boolean().default(false).exactOptional(),
        validateLogin: z.boolean().default(false).exactOptional(),
        body: ListingsProviderInfoSchema,
      }),
    )
    .output(ListingsProviderInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvListingProviders: t.procedure
    .input(z.object({ id: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvListingProvidersDefault: t.procedure.output(ListingsProviderInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLiveTvListingProvidersLineups: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        location: z.string().exactOptional(),
        country: z.string().exactOptional(),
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
    .input(z.object({ recordingId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvLiveStreamFilesStreamIdStreamContainer: t.procedure
    .input(
      z.object({ streamId: z.string(), container: z.string().regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvPrograms: t.procedure
    .input(
      z.object({
        channelIds: z.array(z.uuid()).exactOptional(),
        userId: z.uuid().exactOptional(),
        minStartDate: z.iso.datetime({ offset: true }).exactOptional(),
        hasAired: z.boolean().exactOptional(),
        isAiring: z.boolean().exactOptional(),
        maxStartDate: z.iso.datetime({ offset: true }).exactOptional(),
        minEndDate: z.iso.datetime({ offset: true }).exactOptional(),
        maxEndDate: z.iso.datetime({ offset: true }).exactOptional(),
        isMovie: z.boolean().exactOptional(),
        isSeries: z.boolean().exactOptional(),
        isNews: z.boolean().exactOptional(),
        isKids: z.boolean().exactOptional(),
        isSports: z.boolean().exactOptional(),
        startIndex: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        sortBy: z.array(ItemSortBySchema).exactOptional(),
        sortOrder: z.array(SortOrderSchema).exactOptional(),
        genres: z.array(z.string()).exactOptional(),
        genreIds: z.array(z.uuid()).exactOptional(),
        enableImages: z.boolean().exactOptional(),
        imageTypeLimit: z.int32().exactOptional(),
        enableImageTypes: z.array(ImageTypeSchema).exactOptional(),
        enableUserData: z.boolean().exactOptional(),
        seriesTimerId: z.string().exactOptional(),
        librarySeriesId: z.uuid().exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
        enableTotalRecordCount: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvPrograms: t.procedure
    .input(GetProgramsDtoSchema.meta({ description: 'Get programs dto.' }))
    .output(BaseItemDtoQueryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvProgramsProgramId: t.procedure
    .input(z.object({ programId: z.string(), userId: z.uuid().exactOptional() }))
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvProgramsRecommended: t.procedure
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        startIndex: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        isAiring: z.boolean().exactOptional(),
        hasAired: z.boolean().exactOptional(),
        isSeries: z.boolean().exactOptional(),
        isMovie: z.boolean().exactOptional(),
        isNews: z.boolean().exactOptional(),
        isKids: z.boolean().exactOptional(),
        isSports: z.boolean().exactOptional(),
        enableImages: z.boolean().exactOptional(),
        imageTypeLimit: z.int32().exactOptional(),
        enableImageTypes: z.array(ImageTypeSchema).exactOptional(),
        genreIds: z.array(z.uuid()).exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
        enableUserData: z.boolean().exactOptional(),
        enableTotalRecordCount: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordings: t.procedure
    .input(
      z.object({
        channelId: z.string().exactOptional(),
        userId: z.uuid().exactOptional(),
        startIndex: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        status: RecordingStatusSchema.exactOptional(),
        isInProgress: z.boolean().exactOptional(),
        seriesTimerId: z.string().exactOptional(),
        enableImages: z.boolean().exactOptional(),
        imageTypeLimit: z.int32().exactOptional(),
        enableImageTypes: z.array(ImageTypeSchema).exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
        enableUserData: z.boolean().exactOptional(),
        isMovie: z.boolean().exactOptional(),
        isSeries: z.boolean().exactOptional(),
        isKids: z.boolean().exactOptional(),
        isSports: z.boolean().exactOptional(),
        isNews: z.boolean().exactOptional(),
        isLibraryItem: z.boolean().exactOptional(),
        enableTotalRecordCount: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordingsRecordingId: t.procedure
    .input(z.object({ recordingId: z.uuid(), userId: z.uuid().exactOptional() }))
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvRecordingsRecordingId: t.procedure
    .input(z.object({ recordingId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordingsFolders: t.procedure
    .input(z.object({ userId: z.uuid().exactOptional() }))
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvSeriesTimers: t.procedure
    .input(
      z.object({ sortBy: z.string().exactOptional(), sortOrder: SortOrderSchema.exactOptional() }),
    )
    .output(SeriesTimerInfoDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvSeriesTimers: t.procedure
    .input(SeriesTimerInfoDtoSchema.meta({ description: 'Class SeriesTimerInfoDto.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvSeriesTimersTimerId: t.procedure
    .input(z.object({ timerId: z.string() }))
    .output(SeriesTimerInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvSeriesTimersTimerId: t.procedure
    .input(
      z.object({
        timerId: z.string(),
        body: SeriesTimerInfoDtoSchema.meta({ description: 'Class SeriesTimerInfoDto.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvSeriesTimersTimerId: t.procedure
    .input(z.object({ timerId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTimers: t.procedure
    .input(
      z.object({
        channelId: z.string().exactOptional(),
        seriesTimerId: z.string().exactOptional(),
        isActive: z.boolean().exactOptional(),
        isScheduled: z.boolean().exactOptional(),
      }),
    )
    .output(TimerInfoDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvTimers: t.procedure.input(TimerInfoDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLiveTvTimersTimerId: t.procedure
    .input(z.object({ timerId: z.string() }))
    .output(TimerInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvTimersTimerId: t.procedure
    .input(z.object({ timerId: z.string(), body: TimerInfoDtoSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvTimersTimerId: t.procedure.input(z.object({ timerId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLiveTvTimersDefaults: t.procedure
    .input(z.object({ programId: z.string().exactOptional() }))
    .output(SeriesTimerInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvTunerHosts: t.procedure
    .input(TunerHostInfoSchema)
    .output(TunerHostInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvTunerHosts: t.procedure
    .input(z.object({ id: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTunerHostsTypes: t.procedure.output(z.array(NameIdPairSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLiveTvTunersTunerIdReset: t.procedure
    .input(z.object({ tunerId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTunersDiscover: t.procedure
    .input(z.object({ newDevicesOnly: z.boolean().default(false).exactOptional() }))
    .output(z.array(TunerHostInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTunersDiscvover: t.procedure
    .input(z.object({ newDevicesOnly: z.boolean().default(false).exactOptional() }))
    .output(z.array(TunerHostInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
