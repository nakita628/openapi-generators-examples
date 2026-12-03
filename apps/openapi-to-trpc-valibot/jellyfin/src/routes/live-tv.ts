import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const LiveTvRouter = t.router({
  getLiveTvChannelMappingOptions: t.procedure
    .input(v.partial(v.object({ providerId: v.string() })))
    .output(ChannelMappingOptionsDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvChannelMappings: t.procedure
    .input(v.pipe(SetChannelMappingDtoSchema, v.description('Set channel mapping dto.')))
    .output(TunerChannelMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvChannels: t.procedure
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
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        isMovie: v.optional(v.boolean()),
        isSeries: v.optional(v.boolean()),
        isNews: v.optional(v.boolean()),
        isKids: v.optional(v.boolean()),
        isSports: v.optional(v.boolean()),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        isFavorite: v.optional(v.boolean()),
        isLiked: v.optional(v.boolean()),
        isDisliked: v.optional(v.boolean()),
        enableImages: v.optional(v.boolean()),
        imageTypeLimit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        enableImageTypes: v.optional(v.array(ImageTypeSchema)),
        fields: v.optional(v.array(ItemFieldsSchema)),
        enableUserData: v.optional(v.boolean()),
        sortBy: v.optional(v.array(ItemSortBySchema)),
        sortOrder: v.optional(SortOrderSchema),
        enableFavoriteSorting: v.optional(v.boolean(), false),
        addCurrentProgram: v.optional(v.boolean(), true),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvChannelsChannelId: t.procedure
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
      v.object({
        pw: v.optional(v.string()),
        validateListings: v.optional(v.boolean(), false),
        validateLogin: v.optional(v.boolean(), false),
        body: ListingsProviderInfoSchema,
      }),
    )
    .output(ListingsProviderInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvListingProviders: t.procedure
    .input(v.partial(v.object({ id: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvListingProvidersDefault: t.procedure.output(ListingsProviderInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLiveTvListingProvidersLineups: t.procedure
    .input(
      v.partial(
        v.object({ id: v.string(), type: v.string(), location: v.string(), country: v.string() }),
      ),
    )
    .output(v.array(NameIdPairSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvListingProvidersSchedulesDirectCountries: t.procedure.output(v.file()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLiveTvLiveRecordingsRecordingIdStream: t.procedure
    .input(v.object({ recordingId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvLiveStreamFilesStreamIdStreamContainer: t.procedure
    .input(
      v.object({
        streamId: v.string(),
        container: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvPrograms: t.procedure
    .input(
      v.object({
        channelIds: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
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
        hasAired: v.optional(v.boolean()),
        isAiring: v.optional(v.boolean()),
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
        isMovie: v.optional(v.boolean()),
        isSeries: v.optional(v.boolean()),
        isNews: v.optional(v.boolean()),
        isKids: v.optional(v.boolean()),
        isSports: v.optional(v.boolean()),
        startIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        sortBy: v.optional(v.array(ItemSortBySchema)),
        sortOrder: v.optional(v.array(SortOrderSchema)),
        genres: v.optional(v.array(v.string())),
        genreIds: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        enableImages: v.optional(v.boolean()),
        imageTypeLimit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        enableImageTypes: v.optional(v.array(ImageTypeSchema)),
        enableUserData: v.optional(v.boolean()),
        seriesTimerId: v.optional(v.string()),
        librarySeriesId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        fields: v.optional(v.array(ItemFieldsSchema)),
        enableTotalRecordCount: v.optional(v.boolean(), true),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvPrograms: t.procedure
    .input(v.pipe(GetProgramsDtoSchema, v.description('Get programs dto.')))
    .output(BaseItemDtoQueryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvProgramsProgramId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvProgramsRecommended: t.procedure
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
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        isAiring: v.optional(v.boolean()),
        hasAired: v.optional(v.boolean()),
        isSeries: v.optional(v.boolean()),
        isMovie: v.optional(v.boolean()),
        isNews: v.optional(v.boolean()),
        isKids: v.optional(v.boolean()),
        isSports: v.optional(v.boolean()),
        enableImages: v.optional(v.boolean()),
        imageTypeLimit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        enableImageTypes: v.optional(v.array(ImageTypeSchema)),
        genreIds: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        fields: v.optional(v.array(ItemFieldsSchema)),
        enableUserData: v.optional(v.boolean()),
        enableTotalRecordCount: v.optional(v.boolean(), true),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordings: t.procedure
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
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        status: v.optional(RecordingStatusSchema),
        isInProgress: v.optional(v.boolean()),
        seriesTimerId: v.optional(v.string()),
        enableImages: v.optional(v.boolean()),
        imageTypeLimit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        enableImageTypes: v.optional(v.array(ImageTypeSchema)),
        fields: v.optional(v.array(ItemFieldsSchema)),
        enableUserData: v.optional(v.boolean()),
        isMovie: v.optional(v.boolean()),
        isSeries: v.optional(v.boolean()),
        isKids: v.optional(v.boolean()),
        isSports: v.optional(v.boolean()),
        isNews: v.optional(v.boolean()),
        isLibraryItem: v.optional(v.boolean()),
        enableTotalRecordCount: v.optional(v.boolean(), true),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordingsRecordingId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvRecordingsRecordingId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordingsFolders: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvSeriesTimers: t.procedure
    .input(v.partial(v.object({ sortBy: v.string(), sortOrder: SortOrderSchema })))
    .output(SeriesTimerInfoDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvSeriesTimers: t.procedure
    .input(v.pipe(SeriesTimerInfoDtoSchema, v.description('Class SeriesTimerInfoDto.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvSeriesTimersTimerId: t.procedure
    .input(v.object({ timerId: v.string() }))
    .output(SeriesTimerInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvSeriesTimersTimerId: t.procedure
    .input(
      v.object({
        timerId: v.string(),
        body: v.pipe(SeriesTimerInfoDtoSchema, v.description('Class SeriesTimerInfoDto.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvSeriesTimersTimerId: t.procedure
    .input(v.object({ timerId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTimers: t.procedure
    .input(
      v.partial(
        v.object({
          channelId: v.string(),
          seriesTimerId: v.string(),
          isActive: v.boolean(),
          isScheduled: v.boolean(),
        }),
      ),
    )
    .output(TimerInfoDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvTimers: t.procedure.input(TimerInfoDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLiveTvTimersTimerId: t.procedure
    .input(v.object({ timerId: v.string() }))
    .output(TimerInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvTimersTimerId: t.procedure
    .input(v.object({ timerId: v.string(), body: TimerInfoDtoSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvTimersTimerId: t.procedure.input(v.object({ timerId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLiveTvTimersDefaults: t.procedure
    .input(v.partial(v.object({ programId: v.string() })))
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
    .input(v.partial(v.object({ id: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTunerHostsTypes: t.procedure.output(v.array(NameIdPairSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLiveTvTunersTunerIdReset: t.procedure
    .input(v.object({ tunerId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTunersDiscover: t.procedure
    .input(v.object({ newDevicesOnly: v.optional(v.boolean(), false) }))
    .output(v.array(TunerHostInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTunersDiscvover: t.procedure
    .input(v.object({ newDevicesOnly: v.optional(v.boolean(), false) }))
    .output(v.array(TunerHostInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
