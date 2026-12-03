import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AppriseApiUrlSchema,
  AuthorAsinSchema,
  AuthorDescriptionSchema,
  AuthorExpandedSchema,
  AuthorIdSchema,
  AuthorImagePathSchema,
  AuthorMergedSchema,
  AuthorNameSchema,
  AuthorSchema,
  AuthorSearchNameSchema,
  AuthorUpdatedSchema,
  AutoDownloadEpisodesSchema,
  BodyTemplateSchema,
  CollapseSeriesSchema,
  EmailSettingsSchema,
  EnabledSchema,
  EreaderDeviceObjectSchema,
  EreaderNameSchema,
  FilterBySchema,
  FolderIdSchema,
  ImageFormatSchema,
  ImageHeightSchema,
  ImageRawSchema,
  ImageUrlSchema,
  ImageWidthSchema,
  LibraryDisplayOrderSchema,
  LibraryFoldersSchema,
  LibraryIconSchema,
  LibraryIdNullableSchema,
  LibraryIdSchema,
  LibraryIncludeSchema,
  LibraryItemBaseSchema,
  LibraryItemIdSchema,
  LibraryMediaTypeSchema,
  LibraryNameSchema,
  LibraryProviderSchema,
  LibrarySchema,
  LibrarySettingsSchema,
  LimitSchema,
  MaxFailedAttemptsSchema,
  MaxNotificationQueueSchema,
  MediaTypeSchema,
  MinifiedSchema,
  NotificationEventNameSchema,
  NotificationEventSchema,
  NotificationIdSchema,
  NotificationSettingsSchema,
  NotificationTypeSchema,
  PageSchema,
  PodcastEpisodeSchema,
  PodcastIdSchema,
  PodcastSchema,
  RegionSchema,
  SeriesBooksSchema,
  SeriesDescriptionSchema,
  SeriesIdSchema,
  SeriesNameSchema,
  SeriesSchema,
  SeriesWithProgressAndRSSSchema,
  SortBySchema,
  SortDescSchema,
  TitleTemplateSchema,
  TotalSchema,
  UrlsSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAuthorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: AuthorIdSchema, include: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAuthorsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: AuthorIdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAuthorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: AuthorIdSchema,
          name: Schema.optionalKey(AuthorNameSchema),
          description: Schema.optionalKey(AuthorDescriptionSchema),
          imagePath: Schema.optionalKey(AuthorImagePathSchema),
          asin: Schema.optionalKey(AuthorAsinSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([AuthorSchema, AuthorUpdatedSchema, AuthorMergedSchema]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthorsIdImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: AuthorIdSchema,
          token: Schema.optionalKey(Schema.String),
          ts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          width: Schema.optionalKey(ImageWidthSchema),
          height: Schema.optionalKey(ImageHeightSchema),
          format: Schema.optionalKey(ImageFormatSchema),
          raw: Schema.optionalKey(ImageRawSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthorsIdImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: AuthorIdSchema,
          token: Schema.optionalKey(Schema.String),
          ts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          body: ImageUrlSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAuthorsIdImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: AuthorIdSchema,
          token: Schema.optionalKey(Schema.String),
          ts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAuthorsIdImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: AuthorIdSchema,
          token: Schema.optionalKey(Schema.String),
          ts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          width: Schema.optionalKey(ImageWidthSchema),
          height: Schema.optionalKey(ImageHeightSchema),
          format: Schema.optionalKey(ImageFormatSchema),
          raw: Schema.optionalKey(ImageRawSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthorsIdMatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: AuthorIdSchema,
          q: Schema.optionalKey(AuthorSearchNameSchema),
          asin: Schema.optionalKey(AuthorAsinSchema),
          region: Schema.optionalKey(RegionSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([AuthorSchema, AuthorUpdatedSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEmailsSettings: t.procedure
    .output(Schema.toStandardSchemaV1(EmailSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiEmailsSettings: t.procedure
    .input(Schema.toStandardSchemaV1(EmailSettingsSchema))
    .output(Schema.toStandardSchemaV1(EmailSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEmailsTest: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiEmailsEreaderDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ereaderDevices: Schema.optionalKey(Schema.Array(EreaderDeviceObjectSchema)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ereaderDevices: Schema.optionalKey(Schema.Array(EreaderDeviceObjectSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEmailsSendEbookToDevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryItemId: Schema.optionalKey(LibraryItemIdSchema),
          deviceName: Schema.optionalKey(EreaderNameSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraries: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ libraries: Schema.optionalKey(Schema.Array(LibrarySchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: LibraryNameSchema,
          folders: LibraryFoldersSchema,
          displayOrder: Schema.optionalKey(LibraryDisplayOrderSchema),
          icon: Schema.optionalKey(LibraryIconSchema),
          mediaType: Schema.optionalKey(LibraryMediaTypeSchema),
          provider: Schema.optionalKey(LibraryProviderSchema),
          settings: Schema.optionalKey(LibrarySettingsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LibrarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibrariesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: LibraryIdSchema,
          include: Schema.optionalKey(Schema.String),
          minified: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              jsonSchemaExamples: [1],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LibrarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLibrariesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema })))
    .output(Schema.toStandardSchemaV1(LibrarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLibrariesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: LibraryIdSchema,
          name: Schema.optionalKey(LibraryNameSchema),
          folders: Schema.optionalKey(LibraryFoldersSchema),
          displayOrder: Schema.optionalKey(LibraryDisplayOrderSchema),
          icon: Schema.optionalKey(LibraryIconSchema),
          mediaType: Schema.optionalKey(LibraryMediaTypeSchema),
          provider: Schema.optionalKey(LibraryProviderSchema),
          settings: Schema.optionalKey(LibrarySettingsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LibrarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibrariesIdAuthors: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ authors: Schema.optionalKey(Schema.Array(AuthorExpandedSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibrariesIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: LibraryIdSchema,
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('name'))),
          desc: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          filter: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          minified: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              jsonSchemaExamples: [1],
            }),
          ),
          collapseSeries: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.optionalKey(Schema.Array(LibraryItemBaseSchema)),
          total: Schema.optionalKey(TotalSchema),
          limit: Schema.optionalKey(LimitSchema),
          page: Schema.optionalKey(PageSchema),
          sortBy: Schema.optionalKey(SortBySchema),
          sortDesc: Schema.optionalKey(SortDescSchema),
          filterBy: Schema.optionalKey(FilterBySchema),
          mediaType: Schema.optionalKey(MediaTypeSchema),
          minified: Schema.optionalKey(MinifiedSchema),
          collapseSeries: Schema.optionalKey(CollapseSeriesSchema),
          include: Schema.optionalKey(LibraryIncludeSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLibrariesIdIssues: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ jsonSchemaExamples: ['Issues deleted.'] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibrariesIdSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: LibraryIdSchema,
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          sort: Schema.Literals([
            'name',
            'numBooks',
            'totalDuration',
            'addedAt',
            'lastBookAdded',
            'lastBookUpdated',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('name'))),
          desc: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          filter: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          minified: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              jsonSchemaExamples: [1],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.optionalKey(Schema.Array(SeriesBooksSchema)),
          total: Schema.optionalKey(TotalSchema),
          limit: Schema.optionalKey(LimitSchema),
          page: Schema.optionalKey(PageSchema),
          sortBy: Schema.optionalKey(SortBySchema),
          sortDesc: Schema.optionalKey(SortDescSchema),
          filterBy: Schema.optionalKey(FilterBySchema),
          minified: Schema.optionalKey(MinifiedSchema),
          include: Schema.optionalKey(LibraryIncludeSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibrariesIdSeriesSeriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: LibraryIdSchema,
          seriesId: SeriesIdSchema,
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          sort: Schema.Literals([
            'name',
            'numBooks',
            'totalDuration',
            'addedAt',
            'lastBookAdded',
            'lastBookUpdated',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('name'))),
          desc: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          filter: Schema.optionalKey(Schema.String),
          minified: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              jsonSchemaExamples: [1],
            }),
          ),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesWithProgressAndRSSSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotifications: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ events: Schema.optionalKey(Schema.Array(NotificationEventSchema)) }),
          ),
          settings: Schema.optionalKey(NotificationSettingsSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNotifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(LibraryIdNullableSchema),
          eventName: NotificationEventNameSchema,
          urls: UrlsSchema,
          titleTemplate: TitleTemplateSchema,
          bodyTemplate: BodyTemplateSchema,
          enabled: Schema.optionalKey(EnabledSchema),
          type: Schema.optionalKey(NotificationTypeSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ settings: Schema.optionalKey(NotificationSettingsSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiNotifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appriseApiUrl: Schema.optionalKey(AppriseApiUrlSchema),
          maxFailedAttempts: Schema.optionalKey(MaxFailedAttemptsSchema),
          maxNotificationQueue: Schema.optionalKey(MaxNotificationQueueSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationdata: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ events: Schema.optionalKey(Schema.Array(NotificationEventSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fail: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNotificationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: NotificationIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ settings: Schema.optionalKey(NotificationSettingsSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiNotificationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: NotificationIdSchema,
          libraryId: Schema.optionalKey(LibraryIdSchema),
          eventName: Schema.optionalKey(NotificationEventNameSchema),
          urls: Schema.optionalKey(UrlsSchema),
          titleTemplate: Schema.optionalKey(TitleTemplateSchema),
          bodyTemplate: Schema.optionalKey(BodyTemplateSchema),
          enabled: Schema.optionalKey(EnabledSchema),
          type: Schema.optionalKey(NotificationTypeSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ settings: Schema.optionalKey(NotificationSettingsSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsIdTest: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: NotificationIdSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPodcasts: t.procedure
    .input(Schema.toStandardSchemaV1(PodcastSchema))
    .output(Schema.toStandardSchemaV1(PodcastSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPodcastsFeed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rssFeed: Schema.optionalKey(
            Schema.String.annotate({ description: 'The RSS feed URL of the podcast' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ podcast: Schema.optionalKey(PodcastSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPodcastsOpmlParse: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ opmlText: Schema.optionalKey(Schema.String) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feeds: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                title: Schema.optionalKey(Schema.String),
                feedUrl: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPodcastsOpmlCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feeds: Schema.optionalKey(Schema.Array(Schema.String)),
          libraryId: Schema.optionalKey(LibraryIdSchema),
          folderId: Schema.optionalKey(FolderIdSchema),
          autoDownloadEpisodes: Schema.optionalKey(AutoDownloadEpisodesSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPodcastsIdChecknew: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: PodcastIdSchema,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ episodes: Schema.optionalKey(Schema.Array(PodcastEpisodeSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPodcastsIdClearQueue: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPodcastsIdDownloads: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ downloads: Schema.optionalKey(Schema.Array(PodcastEpisodeSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPodcastsIdSearchEpisode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema, title: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ episodes: Schema.optionalKey(Schema.Array(PodcastEpisodeSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPodcastsIdDownloadEpisodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: PodcastIdSchema, body: Schema.Array(Schema.String) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPodcastsIdMatchEpisodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: PodcastIdSchema, override: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          numEpisodesUpdated: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPodcastsIdEpisodeEpisodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    )
    .output(Schema.toStandardSchemaV1(PodcastEpisodeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPodcastsIdEpisodeEpisodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: PodcastIdSchema,
          episodeId: PodcastIdSchema,
          hard: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PodcastSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPodcastsIdEpisodeEpisodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: PodcastIdSchema, episodeId: PodcastIdSchema, body: Schema.Struct({}) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PodcastSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: SeriesIdSchema,
          include: Schema.optionalKey(
            Schema.Literals([
              'progress',
              'rssfeed',
              'progress,rssfeed',
              'rssfeed,progress',
            ]).annotate({
              description: 'A comma separated list of what to include with the series.',
              jsonSchemaExamples: ['progress,rssfeed'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesWithProgressAndRSSSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSeriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: SeriesIdSchema,
          name: Schema.optionalKey(SeriesNameSchema),
          description: Schema.optionalKey(SeriesDescriptionSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
