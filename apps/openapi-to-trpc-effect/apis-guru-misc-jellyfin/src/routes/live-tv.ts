import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Provider id.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelMappingOptionsDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvChannelMappings: t.procedure
    .input(Schema.toStandardSchemaV1(SetChannelMappingDtoSchema))
    .output(Schema.toStandardSchemaV1(TunerChannelMappingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(ChannelTypeSchema),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Filter by user and attach user data.',
            }),
          ),
          startIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            }),
          ),
          isMovie: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Filter for movies.' }),
          ),
          isSeries: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Filter for series.' }),
          ),
          isNews: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Filter for news.' }),
          ),
          isKids: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Filter for kids.' }),
          ),
          isSports: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Filter for sports.' }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of records to return.',
            }),
          ),
          isFavorite: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Filter by channels that are favorites, or not.',
            }),
          ),
          isLiked: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Filter by channels that are liked, or not.',
            }),
          ),
          isDisliked: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Filter by channels that are disliked, or not.',
            }),
          ),
          enableImages: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Include image information in output.',
            }),
          ),
          imageTypeLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The max number of images to return, per image type.',
            }),
          ),
          enableImageTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImageTypeSchema)).annotate({
              description: '"Optional. The image types to include in the output.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ItemFieldsSchema)).annotate({
              description:
                'Optional. Specify additional fields of information to return in the output.',
            }),
          ),
          enableUserData: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Include user data.' }),
          ),
          sortBy: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Optional. Key to sort by.',
            }),
          ),
          sortOrder: Schema.optionalKey(SortOrderSchema),
          enableFavoriteSorting: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Optional. Incorporate favorite and like status into channel sorting.',
          }),
          addCurrentProgram: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Optional. Adds current program info to each channel.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvChannelsChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Channel id.' }),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Attach user data.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvGuideInfo: t.procedure.output(Schema.toStandardSchemaV1(GuideInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLiveTvInfo: t.procedure.output(Schema.toStandardSchemaV1(LiveTvInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLiveTvListingProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pw: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Password.' }),
          ),
          validateListings: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Validate listings.' }),
          validateLogin: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Validate login.' }),
          ChannelMappings: Schema.optionalKey(Schema.NullOr(Schema.Array(NameValuePairSchema))),
          Country: Schema.optionalKey(Schema.NullOr(Schema.String)),
          EnableAllTuners: Schema.optionalKey(Schema.Boolean),
          EnabledTuners: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          Id: Schema.optionalKey(Schema.NullOr(Schema.String)),
          KidsCategories: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          ListingsId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          MovieCategories: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          MoviePrefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
          NewsCategories: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          Password: Schema.optionalKey(Schema.NullOr(Schema.String)),
          Path: Schema.optionalKey(Schema.NullOr(Schema.String)),
          PreferredLanguage: Schema.optionalKey(Schema.NullOr(Schema.String)),
          SportsCategories: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          UserAgent: Schema.optionalKey(Schema.NullOr(Schema.String)),
          Username: Schema.optionalKey(Schema.NullOr(Schema.String)),
          ZipCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingsProviderInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvListingProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Listing provider id.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvListingProvidersDefault: t.procedure
    .output(Schema.toStandardSchemaV1(ListingsProviderInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvListingProvidersLineups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Provider id.' }),
          ),
          type: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Provider type.' }),
          ),
          location: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Location.' }),
          ),
          country: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Country.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NameIdPairSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvListingProvidersSchedulesDirectCountries: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvLiveRecordingsRecordingIdStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ recordingId: Schema.String.annotate({ description: 'Recording id.' }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvLiveStreamFilesStreamIdStreamContainer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          streamId: Schema.String.annotate({ description: 'Stream id.' }),
          container: Schema.String.annotate({ description: 'Container type.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvPrograms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description: 'The channels to return guide information for.',
            }),
          ),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Filter by user id.',
            }),
          ),
          minStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Optional. The minimum premiere start date.' }),
          ),
          hasAired: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Filter by programs that have completed airing, or not.',
            }),
          ),
          isAiring: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Filter by programs that are currently airing, or not.',
            }),
          ),
          maxStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Optional. The maximum premiere start date.' }),
          ),
          minEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Optional. The minimum premiere end date.' }),
          ),
          maxEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Optional. The maximum premiere end date.' }),
          ),
          isMovie: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Filter for movies.' }),
          ),
          isSeries: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Filter for series.' }),
          ),
          isNews: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Filter for news.' }),
          ),
          isKids: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Filter for kids.' }),
          ),
          isSports: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Filter for sports.' }),
          ),
          startIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of records to return.',
            }),
          ),
          sortBy: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Specify one or more sort orders, comma delimited. Options: Name, StartDate.',
            }),
          ),
          sortOrder: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Sort Order - Ascending,Descending.',
            }),
          ),
          genres: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'The genres to return guide information for.',
            }),
          ),
          genreIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description: 'The genre ids to return guide information for.',
            }),
          ),
          enableImages: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Include image information in output.',
            }),
          ),
          imageTypeLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The max number of images to return, per image type.',
            }),
          ),
          enableImageTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImageTypeSchema)).annotate({
              description: 'Optional. The image types to include in the output.',
            }),
          ),
          enableUserData: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Include user data.' }),
          ),
          seriesTimerId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Filter by series timer id.',
            }),
          ),
          librarySeriesId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Filter by library series id.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ItemFieldsSchema)).annotate({
              description:
                'Optional. Specify additional fields of information to return in the output.',
            }),
          ),
          enableTotalRecordCount: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Retrieve total record count.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvPrograms: t.procedure
    .input(Schema.toStandardSchemaV1(GetProgramsDtoSchema))
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvProgramsRecommended: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. filter by user id.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of records to return.',
            }),
          ),
          isAiring: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Filter by programs that are currently airing, or not.',
            }),
          ),
          hasAired: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Filter by programs that have completed airing, or not.',
            }),
          ),
          isSeries: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Filter for series.' }),
          ),
          isMovie: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Filter for movies.' }),
          ),
          isNews: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Filter for news.' }),
          ),
          isKids: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Filter for kids.' }),
          ),
          isSports: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Filter for sports.' }),
          ),
          enableImages: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Include image information in output.',
            }),
          ),
          imageTypeLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The max number of images to return, per image type.',
            }),
          ),
          enableImageTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImageTypeSchema)).annotate({
              description: 'Optional. The image types to include in the output.',
            }),
          ),
          genreIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description: 'The genres to return guide information for.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ItemFieldsSchema)).annotate({
              description:
                'Optional. Specify additional fields of information to return in the output.',
            }),
          ),
          enableUserData: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. include user data.' }),
          ),
          enableTotalRecordCount: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Retrieve total record count.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvProgramsProgramId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          programId: Schema.String.annotate({ description: 'Program id.' }),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Attach user data.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Filter by channel id.',
            }),
          ),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Filter by user and attach user data.',
            }),
          ),
          startIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of records to return.',
            }),
          ),
          status: Schema.optionalKey(RecordingStatusSchema),
          isInProgress: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Filter by recordings that are in progress, or not.',
            }),
          ),
          seriesTimerId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Filter by recordings belonging to a series timer.',
            }),
          ),
          enableImages: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Include image information in output.',
            }),
          ),
          imageTypeLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The max number of images to return, per image type.',
            }),
          ),
          enableImageTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImageTypeSchema)).annotate({
              description: 'Optional. The image types to include in the output.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ItemFieldsSchema)).annotate({
              description:
                'Optional. Specify additional fields of information to return in the output.',
            }),
          ),
          enableUserData: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Include user data.' }),
          ),
          isMovie: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Filter for movies.' }),
          ),
          isSeries: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Filter for series.' }),
          ),
          isKids: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Filter for kids.' }),
          ),
          isSports: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Filter for sports.' }),
          ),
          isNews: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Filter for news.' }),
          ),
          isLibraryItem: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Filter for is library item.',
            }),
          ),
          enableTotalRecordCount: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Optional. Return total record count.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordingsFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Filter by user and attach user data.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordingsGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Filter by user and attach user data.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordingsGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Group id.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordingsSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Filter by channel id.',
            }),
          ),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Filter by user and attach user data.',
            }),
          ),
          groupId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Filter by recording group.',
            }),
          ),
          startIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of records to return.',
            }),
          ),
          status: Schema.optionalKey(RecordingStatusSchema),
          isInProgress: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Filter by recordings that are in progress, or not.',
            }),
          ),
          seriesTimerId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Filter by recordings belonging to a series timer.',
            }),
          ),
          enableImages: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Include image information in output.',
            }),
          ),
          imageTypeLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The max number of images to return, per image type.',
            }),
          ),
          enableImageTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImageTypeSchema)).annotate({
              description: 'Optional. The image types to include in the output.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ItemFieldsSchema)).annotate({
              description:
                'Optional. Specify additional fields of information to return in the output.',
            }),
          ),
          enableUserData: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Include user data.' }),
          ),
          enableTotalRecordCount: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Optional. Return total record count.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordingsRecordingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recordingId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Recording id.',
          }),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Attach user data.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvRecordingsRecordingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recordingId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Recording id.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvSeriesTimers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sortBy: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Sort by SortName or Priority.',
            }),
          ),
          sortOrder: Schema.optionalKey(SortOrderSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesTimerInfoDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvSeriesTimers: t.procedure
    .input(Schema.toStandardSchemaV1(SeriesTimerInfoDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvSeriesTimersTimerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ timerId: Schema.String.annotate({ description: 'Timer id.' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesTimerInfoDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvSeriesTimersTimerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timerId: Schema.String.annotate({ description: 'Timer id.' }),
          ChannelId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'ChannelId of the recording.',
            }),
          ),
          ChannelName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'ChannelName of the recording.' }),
          ),
          ChannelPrimaryImageTag: Schema.optionalKey(Schema.NullOr(Schema.String)),
          DayPattern: Schema.optionalKey(DayPatternSchema),
          Days: Schema.optionalKey(
            Schema.NullOr(Schema.Array(DayOfWeekSchema)).annotate({
              description: 'Gets or sets the days.',
            }),
          ),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The end date of the recording, in UTC.' }),
          ),
          ExternalChannelId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the external channel identifier.',
            }),
          ),
          ExternalId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the external identifier.',
            }),
          ),
          ExternalProgramId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the external program identifier.',
            }),
          ),
          Id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Id of the recording.' }),
          ),
          ImageTags: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description: 'Gets or sets the image tags.',
            }),
          ),
          IsPostPaddingRequired: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Gets or sets a value indicating whether this instance is post padding required.',
            }),
          ),
          IsPrePaddingRequired: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Gets or sets a value indicating whether this instance is pre padding required.',
            }),
          ),
          KeepUntil: Schema.optionalKey(KeepUntilSchema),
          KeepUpTo: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          Name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Name of the recording.' }),
          ),
          Overview: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Description of the recording.' }),
          ),
          ParentBackdropImageTags: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Gets or sets the parent backdrop image tags.',
            }),
          ),
          ParentBackdropItemId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
            }),
          ),
          ParentPrimaryImageItemId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the parent primary image item identifier.',
            }),
          ),
          ParentPrimaryImageTag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the parent primary image tag.',
            }),
          ),
          ParentThumbImageTag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the parent thumb image tag.',
            }),
          ),
          ParentThumbItemId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the parent thumb item id.',
            }),
          ),
          PostPaddingSeconds: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Gets or sets the post padding seconds.',
            }),
          ),
          PrePaddingSeconds: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Gets or sets the pre padding seconds.',
            }),
          ),
          Priority: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Gets or sets the priority.',
            }),
          ),
          ProgramId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the program identifier.',
            }),
          ),
          RecordAnyChannel: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Gets or sets a value indicating whether [record any channel].',
            }),
          ),
          RecordAnyTime: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Gets or sets a value indicating whether [record any time].',
            }),
          ),
          RecordNewOnly: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Gets or sets a value indicating whether [record new only].',
            }),
          ),
          ServerId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the server identifier.',
            }),
          ),
          ServiceName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the name of the service.',
            }),
          ),
          SkipEpisodesInLibrary: Schema.optionalKey(Schema.Boolean),
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The start date of the recording, in UTC.' }),
          ),
          Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvSeriesTimersTimerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ timerId: Schema.String.annotate({ description: 'Timer id.' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTimers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Filter by channel id.',
            }),
          ),
          seriesTimerId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Filter by timers belonging to a series timer.',
            }),
          ),
          isActive: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Filter by timers that are active.',
            }),
          ),
          isScheduled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Filter by timers that are scheduled.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TimerInfoDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvTimers: t.procedure
    .input(Schema.toStandardSchemaV1(TimerInfoDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTimersDefaults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          programId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. To attach default values based on a program.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesTimerInfoDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTimersTimerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ timerId: Schema.String.annotate({ description: 'Timer id.' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TimerInfoDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvTimersTimerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timerId: Schema.String.annotate({ description: 'Timer id.' }),
          ChannelId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'ChannelId of the recording.',
            }),
          ),
          ChannelName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'ChannelName of the recording.' }),
          ),
          ChannelPrimaryImageTag: Schema.optionalKey(Schema.NullOr(Schema.String)),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The end date of the recording, in UTC.' }),
          ),
          ExternalChannelId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the external channel identifier.',
            }),
          ),
          ExternalId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the external identifier.',
            }),
          ),
          ExternalProgramId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the external program identifier.',
            }),
          ),
          ExternalSeriesTimerId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the external series timer identifier.',
            }),
          ),
          Id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Id of the recording.' }),
          ),
          IsPostPaddingRequired: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Gets or sets a value indicating whether this instance is post padding required.',
            }),
          ),
          IsPrePaddingRequired: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Gets or sets a value indicating whether this instance is pre padding required.',
            }),
          ),
          KeepUntil: Schema.optionalKey(KeepUntilSchema),
          Name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Name of the recording.' }),
          ),
          Overview: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Description of the recording.' }),
          ),
          ParentBackdropImageTags: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Gets or sets the parent backdrop image tags.',
            }),
          ),
          ParentBackdropItemId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
            }),
          ),
          PostPaddingSeconds: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Gets or sets the post padding seconds.',
            }),
          ),
          PrePaddingSeconds: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Gets or sets the pre padding seconds.',
            }),
          ),
          Priority: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Gets or sets the priority.',
            }),
          ),
          ProgramId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the program identifier.',
            }),
          ),
          ProgramInfo: Schema.optionalKey(BaseItemDtoSchema),
          RunTimeTicks: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({ description: 'Gets or sets the run time ticks.' }),
          ),
          SeriesTimerId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the series timer identifier.',
            }),
          ),
          ServerId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the server identifier.',
            }),
          ),
          ServiceName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the name of the service.',
            }),
          ),
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The start date of the recording, in UTC.' }),
          ),
          Status: Schema.optionalKey(RecordingStatusSchema),
          Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvTimersTimerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ timerId: Schema.String.annotate({ description: 'Timer id.' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvTunerHosts: t.procedure
    .input(Schema.toStandardSchemaV1(TunerHostInfoSchema))
    .output(Schema.toStandardSchemaV1(TunerHostInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvTunerHosts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Tuner host id.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTunerHostsTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(NameIdPairSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTunersDiscover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          newDevicesOnly: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Only discover new tuners.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TunerHostInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTunersDiscvover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          newDevicesOnly: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Only discover new tuners.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TunerHostInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvTunersTunerIdReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tunerId: Schema.String.annotate({ description: 'Tuner id.' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
