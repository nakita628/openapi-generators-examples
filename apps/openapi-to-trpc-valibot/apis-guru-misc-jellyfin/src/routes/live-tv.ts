import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({ providerId: v.pipe(v.nullable(v.string()), v.description('Provider id.')) }),
      ),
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
      v.object({
        type: v.optional(ChannelTypeSchema),
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Filter by user and attach user data.'),
          ),
        ),
        startIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
          ),
        ),
        isMovie: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Filter for movies.')),
        ),
        isSeries: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Filter for series.')),
        ),
        isNews: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Filter for news.')),
        ),
        isKids: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Filter for kids.')),
        ),
        isSports: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Filter for sports.')),
        ),
        limit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of records to return.'),
          ),
        ),
        isFavorite: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Filter by channels that are favorites, or not.'),
          ),
        ),
        isLiked: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Filter by channels that are liked, or not.'),
          ),
        ),
        isDisliked: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Filter by channels that are disliked, or not.'),
          ),
        ),
        enableImages: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Include image information in output.'),
          ),
        ),
        imageTypeLimit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The max number of images to return, per image type.'),
          ),
        ),
        enableImageTypes: v.optional(
          v.pipe(
            v.nullable(v.array(ImageTypeSchema)),
            v.description('"Optional. The image types to include in the output.'),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(ItemFieldsSchema)),
            v.description(
              'Optional. Specify additional fields of information to return in the output.',
            ),
          ),
        ),
        enableUserData: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Include user data.')),
        ),
        sortBy: v.optional(
          v.pipe(v.nullable(v.array(v.string())), v.description('Optional. Key to sort by.')),
        ),
        sortOrder: v.optional(SortOrderSchema),
        enableFavoriteSorting: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Optional. Incorporate favorite and like status into channel sorting.'),
        ),
        addCurrentProgram: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Optional. Adds current program info to each channel.'),
        ),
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
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Channel id.'),
        ),
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Attach user data.'),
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
        pw: v.optional(v.pipe(v.nullable(v.string()), v.description('Password.'))),
        validateListings: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Validate listings.'),
        ),
        validateLogin: v.pipe(v.optional(v.boolean(), false), v.description('Validate login.')),
        ChannelMappings: v.optional(v.nullable(v.array(NameValuePairSchema))),
        Country: v.optional(v.nullable(v.string())),
        EnableAllTuners: v.optional(v.boolean()),
        EnabledTuners: v.optional(v.nullable(v.array(v.string()))),
        Id: v.optional(v.nullable(v.string())),
        KidsCategories: v.optional(v.nullable(v.array(v.string()))),
        ListingsId: v.optional(v.nullable(v.string())),
        MovieCategories: v.optional(v.nullable(v.array(v.string()))),
        MoviePrefix: v.optional(v.nullable(v.string())),
        NewsCategories: v.optional(v.nullable(v.array(v.string()))),
        Password: v.optional(v.nullable(v.string())),
        Path: v.optional(v.nullable(v.string())),
        PreferredLanguage: v.optional(v.nullable(v.string())),
        SportsCategories: v.optional(v.nullable(v.array(v.string()))),
        Type: v.optional(v.nullable(v.string())),
        UserAgent: v.optional(v.nullable(v.string())),
        Username: v.optional(v.nullable(v.string())),
        ZipCode: v.optional(v.nullable(v.string())),
      }),
    )
    .output(ListingsProviderInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvListingProviders: t.procedure
    .input(
      v.partial(
        v.object({ id: v.pipe(v.nullable(v.string()), v.description('Listing provider id.')) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvListingProvidersDefault: t.procedure.output(ListingsProviderInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLiveTvListingProvidersLineups: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(v.nullable(v.string()), v.description('Provider id.')),
          type: v.pipe(v.nullable(v.string()), v.description('Provider type.')),
          location: v.pipe(v.nullable(v.string()), v.description('Location.')),
          country: v.pipe(v.nullable(v.string()), v.description('Country.')),
        }),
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
    .input(v.object({ recordingId: v.pipe(v.string(), v.description('Recording id.')) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvLiveStreamFilesStreamIdStreamContainer: t.procedure
    .input(
      v.object({
        streamId: v.pipe(v.string(), v.description('Stream id.')),
        container: v.pipe(v.string(), v.description('Container type.')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvPrograms: t.procedure
    .input(
      v.object({
        channelIds: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description('The channels to return guide information for.'),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Filter by user id.'),
          ),
        ),
        minStartDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Optional. The minimum premiere start date.'),
          ),
        ),
        hasAired: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Filter by programs that have completed airing, or not.'),
          ),
        ),
        isAiring: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Filter by programs that are currently airing, or not.'),
          ),
        ),
        maxStartDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Optional. The maximum premiere start date.'),
          ),
        ),
        minEndDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Optional. The minimum premiere end date.'),
          ),
        ),
        maxEndDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Optional. The maximum premiere end date.'),
          ),
        ),
        isMovie: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Filter for movies.')),
        ),
        isSeries: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Filter for series.')),
        ),
        isNews: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Filter for news.')),
        ),
        isKids: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Filter for kids.')),
        ),
        isSports: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Filter for sports.')),
        ),
        startIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of records to return.'),
          ),
        ),
        sortBy: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Specify one or more sort orders, comma delimited. Options: Name, StartDate.',
            ),
          ),
        ),
        sortOrder: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Sort Order - Ascending,Descending.')),
        ),
        genres: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('The genres to return guide information for.'),
          ),
        ),
        genreIds: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description('The genre ids to return guide information for.'),
          ),
        ),
        enableImages: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Include image information in output.'),
          ),
        ),
        imageTypeLimit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The max number of images to return, per image type.'),
          ),
        ),
        enableImageTypes: v.optional(
          v.pipe(
            v.nullable(v.array(ImageTypeSchema)),
            v.description('Optional. The image types to include in the output.'),
          ),
        ),
        enableUserData: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Include user data.')),
        ),
        seriesTimerId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional. Filter by series timer id.')),
        ),
        librarySeriesId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Filter by library series id.'),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(ItemFieldsSchema)),
            v.description(
              'Optional. Specify additional fields of information to return in the output.',
            ),
          ),
        ),
        enableTotalRecordCount: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Retrieve total record count.'),
        ),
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
      v.object({
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. filter by user id.'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of records to return.'),
          ),
        ),
        isAiring: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Filter by programs that are currently airing, or not.'),
          ),
        ),
        hasAired: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Filter by programs that have completed airing, or not.'),
          ),
        ),
        isSeries: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Filter for series.')),
        ),
        isMovie: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Filter for movies.')),
        ),
        isNews: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Filter for news.')),
        ),
        isKids: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Filter for kids.')),
        ),
        isSports: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Filter for sports.')),
        ),
        enableImages: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Include image information in output.'),
          ),
        ),
        imageTypeLimit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The max number of images to return, per image type.'),
          ),
        ),
        enableImageTypes: v.optional(
          v.pipe(
            v.nullable(v.array(ImageTypeSchema)),
            v.description('Optional. The image types to include in the output.'),
          ),
        ),
        genreIds: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description('The genres to return guide information for.'),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(ItemFieldsSchema)),
            v.description(
              'Optional. Specify additional fields of information to return in the output.',
            ),
          ),
        ),
        enableUserData: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. include user data.')),
        ),
        enableTotalRecordCount: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Retrieve total record count.'),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvProgramsProgramId: t.procedure
    .input(
      v.object({
        programId: v.pipe(v.string(), v.description('Program id.')),
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Attach user data.'),
          ),
        ),
      }),
    )
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordings: t.procedure
    .input(
      v.object({
        channelId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional. Filter by channel id.')),
        ),
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Filter by user and attach user data.'),
          ),
        ),
        startIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of records to return.'),
          ),
        ),
        status: v.optional(RecordingStatusSchema),
        isInProgress: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Filter by recordings that are in progress, or not.'),
          ),
        ),
        seriesTimerId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Filter by recordings belonging to a series timer.'),
          ),
        ),
        enableImages: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Include image information in output.'),
          ),
        ),
        imageTypeLimit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The max number of images to return, per image type.'),
          ),
        ),
        enableImageTypes: v.optional(
          v.pipe(
            v.nullable(v.array(ImageTypeSchema)),
            v.description('Optional. The image types to include in the output.'),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(ItemFieldsSchema)),
            v.description(
              'Optional. Specify additional fields of information to return in the output.',
            ),
          ),
        ),
        enableUserData: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Include user data.')),
        ),
        isMovie: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Filter for movies.')),
        ),
        isSeries: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Filter for series.')),
        ),
        isKids: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Filter for kids.')),
        ),
        isSports: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Filter for sports.')),
        ),
        isNews: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Filter for news.')),
        ),
        isLibraryItem: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Filter for is library item.')),
        ),
        enableTotalRecordCount: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Optional. Return total record count.'),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordingsFolders: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Filter by user and attach user data.'),
          ),
        }),
      ),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordingsGroups: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Filter by user and attach user data.'),
          ),
        }),
      ),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordingsGroupsGroupId: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Group id.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordingsSeries: t.procedure
    .input(
      v.object({
        channelId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional. Filter by channel id.')),
        ),
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Filter by user and attach user data.'),
          ),
        ),
        groupId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional. Filter by recording group.')),
        ),
        startIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of records to return.'),
          ),
        ),
        status: v.optional(RecordingStatusSchema),
        isInProgress: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Filter by recordings that are in progress, or not.'),
          ),
        ),
        seriesTimerId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Filter by recordings belonging to a series timer.'),
          ),
        ),
        enableImages: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Include image information in output.'),
          ),
        ),
        imageTypeLimit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The max number of images to return, per image type.'),
          ),
        ),
        enableImageTypes: v.optional(
          v.pipe(
            v.nullable(v.array(ImageTypeSchema)),
            v.description('Optional. The image types to include in the output.'),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(ItemFieldsSchema)),
            v.description(
              'Optional. Specify additional fields of information to return in the output.',
            ),
          ),
        ),
        enableUserData: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Include user data.')),
        ),
        enableTotalRecordCount: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Optional. Return total record count.'),
        ),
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
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Recording id.'),
        ),
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Attach user data.'),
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
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Recording id.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvSeriesTimers: t.procedure
    .input(
      v.partial(
        v.object({
          sortBy: v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Sort by SortName or Priority.'),
          ),
          sortOrder: SortOrderSchema,
        }),
      ),
    )
    .output(SeriesTimerInfoDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvSeriesTimers: t.procedure.input(SeriesTimerInfoDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLiveTvSeriesTimersTimerId: t.procedure
    .input(v.object({ timerId: v.pipe(v.string(), v.description('Timer id.')) }))
    .output(SeriesTimerInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvSeriesTimersTimerId: t.procedure
    .input(
      v.object({
        timerId: v.pipe(v.string(), v.description('Timer id.')),
        ChannelId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('ChannelId of the recording.'),
          ),
        ),
        ChannelName: v.optional(
          v.pipe(v.nullable(v.string()), v.description('ChannelName of the recording.')),
        ),
        ChannelPrimaryImageTag: v.optional(v.nullable(v.string())),
        DayPattern: v.optional(DayPatternSchema),
        Days: v.optional(
          v.pipe(v.nullable(v.array(DayOfWeekSchema)), v.description('Gets or sets the days.')),
        ),
        EndDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The end date of the recording, in UTC.'),
          ),
        ),
        ExternalChannelId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the external channel identifier.'),
          ),
        ),
        ExternalId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the external identifier.')),
        ),
        ExternalProgramId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the external program identifier.'),
          ),
        ),
        Id: v.optional(v.pipe(v.nullable(v.string()), v.description('Id of the recording.'))),
        ImageTags: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description('Gets or sets the image tags.'),
          ),
        ),
        IsPostPaddingRequired: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Gets or sets a value indicating whether this instance is post padding required.',
            ),
          ),
        ),
        IsPrePaddingRequired: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Gets or sets a value indicating whether this instance is pre padding required.',
            ),
          ),
        ),
        KeepUntil: v.optional(KeepUntilSchema),
        KeepUpTo: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        Name: v.optional(v.pipe(v.nullable(v.string()), v.description('Name of the recording.'))),
        Overview: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Description of the recording.')),
        ),
        ParentBackdropImageTags: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Gets or sets the parent backdrop image tags.'),
          ),
        ),
        ParentBackdropItemId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
            ),
          ),
        ),
        ParentPrimaryImageItemId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the parent primary image item identifier.'),
          ),
        ),
        ParentPrimaryImageTag: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the parent primary image tag.'),
          ),
        ),
        ParentThumbImageTag: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the parent thumb image tag.')),
        ),
        ParentThumbItemId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the parent thumb item id.')),
        ),
        PostPaddingSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Gets or sets the post padding seconds.'),
          ),
        ),
        PrePaddingSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Gets or sets the pre padding seconds.'),
          ),
        ),
        Priority: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Gets or sets the priority.'),
          ),
        ),
        ProgramId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the program identifier.')),
        ),
        RecordAnyChannel: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Gets or sets a value indicating whether [record any channel].'),
          ),
        ),
        RecordAnyTime: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Gets or sets a value indicating whether [record any time].'),
          ),
        ),
        RecordNewOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Gets or sets a value indicating whether [record new only].'),
          ),
        ),
        ServerId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the server identifier.')),
        ),
        ServiceName: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the name of the service.')),
        ),
        SkipEpisodesInLibrary: v.optional(v.boolean()),
        StartDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The start date of the recording, in UTC.'),
          ),
        ),
        Type: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvSeriesTimersTimerId: t.procedure
    .input(v.object({ timerId: v.pipe(v.string(), v.description('Timer id.')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTimers: t.procedure
    .input(
      v.partial(
        v.object({
          channelId: v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Filter by channel id.'),
          ),
          seriesTimerId: v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Filter by timers belonging to a series timer.'),
          ),
          isActive: v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Filter by timers that are active.'),
          ),
          isScheduled: v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Filter by timers that are scheduled.'),
          ),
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
  getLiveTvTimersDefaults: t.procedure
    .input(
      v.partial(
        v.object({
          programId: v.pipe(
            v.nullable(v.string()),
            v.description('Optional. To attach default values based on a program.'),
          ),
        }),
      ),
    )
    .output(SeriesTimerInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTimersTimerId: t.procedure
    .input(v.object({ timerId: v.pipe(v.string(), v.description('Timer id.')) }))
    .output(TimerInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvTimersTimerId: t.procedure
    .input(
      v.object({
        timerId: v.pipe(v.string(), v.description('Timer id.')),
        ChannelId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('ChannelId of the recording.'),
          ),
        ),
        ChannelName: v.optional(
          v.pipe(v.nullable(v.string()), v.description('ChannelName of the recording.')),
        ),
        ChannelPrimaryImageTag: v.optional(v.nullable(v.string())),
        EndDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The end date of the recording, in UTC.'),
          ),
        ),
        ExternalChannelId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the external channel identifier.'),
          ),
        ),
        ExternalId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the external identifier.')),
        ),
        ExternalProgramId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the external program identifier.'),
          ),
        ),
        ExternalSeriesTimerId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the external series timer identifier.'),
          ),
        ),
        Id: v.optional(v.pipe(v.nullable(v.string()), v.description('Id of the recording.'))),
        IsPostPaddingRequired: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Gets or sets a value indicating whether this instance is post padding required.',
            ),
          ),
        ),
        IsPrePaddingRequired: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Gets or sets a value indicating whether this instance is pre padding required.',
            ),
          ),
        ),
        KeepUntil: v.optional(KeepUntilSchema),
        Name: v.optional(v.pipe(v.nullable(v.string()), v.description('Name of the recording.'))),
        Overview: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Description of the recording.')),
        ),
        ParentBackdropImageTags: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Gets or sets the parent backdrop image tags.'),
          ),
        ),
        ParentBackdropItemId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
            ),
          ),
        ),
        PostPaddingSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Gets or sets the post padding seconds.'),
          ),
        ),
        PrePaddingSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Gets or sets the pre padding seconds.'),
          ),
        ),
        Priority: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Gets or sets the priority.'),
          ),
        ),
        ProgramId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the program identifier.')),
        ),
        ProgramInfo: v.optional(BaseItemDtoSchema),
        RunTimeTicks: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('Gets or sets the run time ticks.'),
          ),
        ),
        SeriesTimerId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the series timer identifier.'),
          ),
        ),
        ServerId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the server identifier.')),
        ),
        ServiceName: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the name of the service.')),
        ),
        StartDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The start date of the recording, in UTC.'),
          ),
        ),
        Status: v.optional(RecordingStatusSchema),
        Type: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvTimersTimerId: t.procedure
    .input(v.object({ timerId: v.pipe(v.string(), v.description('Timer id.')) }))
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
      v.partial(v.object({ id: v.pipe(v.nullable(v.string()), v.description('Tuner host id.')) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTunerHostsTypes: t.procedure.output(v.array(NameIdPairSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLiveTvTunersDiscover: t.procedure
    .input(
      v.object({
        newDevicesOnly: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Only discover new tuners.'),
        ),
      }),
    )
    .output(v.array(TunerHostInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTunersDiscvover: t.procedure
    .input(
      v.object({
        newDevicesOnly: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Only discover new tuners.'),
        ),
      }),
    )
    .output(v.array(TunerHostInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvTunersTunerIdReset: t.procedure
    .input(v.object({ tunerId: v.pipe(v.string(), v.description('Tuner id.')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
