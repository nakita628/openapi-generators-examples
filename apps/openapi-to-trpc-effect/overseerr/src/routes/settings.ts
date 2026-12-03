import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  DiscordSettingsSchema,
  DiscoverSliderSchema,
  GotifySettingsSchema,
  JobSchema,
  LunaSeaSettingsSchema,
  MainSettingsSchema,
  NotificationEmailSettingsSchema,
  PlexDeviceSchema,
  PlexLibrarySchema,
  PlexSettingsSchema,
  PublicSettingsSchema,
  PushbulletSettingsSchema,
  PushoverSettingsSchema,
  RadarrSettingsSchema,
  ServiceProfileSchema,
  SlackSettingsSchema,
  SonarrSettingsSchema,
  TautulliSettingsSchema,
  TelegramSettingsSchema,
  WebPushSettingsSchema,
  WebhookSettingsSchema,
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettingsMain: t.procedure.output(Schema.toStandardSchemaV1(MainSettingsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsMain: t.procedure
    .input(Schema.toStandardSchemaV1(MainSettingsSchema))
    .output(Schema.toStandardSchemaV1(MainSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsMainRegenerate: t.procedure
    .output(Schema.toStandardSchemaV1(MainSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsPlex: t.procedure.output(Schema.toStandardSchemaV1(PlexSettingsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsPlex: t.procedure
    .input(Schema.toStandardSchemaV1(PlexSettingsSchema))
    .output(Schema.toStandardSchemaV1(PlexSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsPlexLibrary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sync: Schema.optionalKey(Schema.NullOr(Schema.String)),
          enable: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlexLibrarySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsPlexSync: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          running: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          progress: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          total: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          currentLibrary: Schema.optionalKey(PlexLibrarySchema),
          libraries: Schema.optionalKey(Schema.Array(PlexLibrarySchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsPlexSync: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cancel: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          start: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          running: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          progress: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          total: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          currentLibrary: Schema.optionalKey(PlexLibrarySchema),
          libraries: Schema.optionalKey(Schema.Array(PlexLibrarySchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsPlexDevicesServers: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(PlexDeviceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsPlexUsers: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            title: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            email: Schema.optionalKey(Schema.String),
            thumb: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsTautulli: t.procedure
    .output(Schema.toStandardSchemaV1(TautulliSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTautulli: t.procedure
    .input(Schema.toStandardSchemaV1(TautulliSettingsSchema))
    .output(Schema.toStandardSchemaV1(TautulliSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsRadarr: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(RadarrSettingsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsRadarr: t.procedure
    .input(Schema.toStandardSchemaV1(RadarrSettingsSchema))
    .output(Schema.toStandardSchemaV1(RadarrSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsRadarrTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hostname: Schema.String.annotate({ jsonSchemaExamples: ['127.0.0.1'] }),
          port: Schema.Number.annotate({ jsonSchemaExamples: [7878] }),
          apiKey: Schema.String.annotate({ jsonSchemaExamples: ['yourapikey'] }),
          useSsl: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          baseUrl: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ profiles: Schema.optionalKey(Schema.Array(ServiceProfileSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsRadarrRadarrId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          radarrId: Schema.Number.check(Schema.isInt()),
          id: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [0], readOnly: true }),
          ),
          name: Schema.String.annotate({ jsonSchemaExamples: ['Radarr Main'] }),
          hostname: Schema.String.annotate({ jsonSchemaExamples: ['127.0.0.1'] }),
          port: Schema.Number.annotate({ jsonSchemaExamples: [7878] }),
          apiKey: Schema.String.annotate({ jsonSchemaExamples: ['exampleapikey'] }),
          useSsl: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          baseUrl: Schema.optionalKey(Schema.String),
          activeProfileId: Schema.Number.annotate({ jsonSchemaExamples: [1] }),
          activeProfileName: Schema.String.annotate({ jsonSchemaExamples: ['720p/1080p'] }),
          activeDirectory: Schema.String.annotate({ jsonSchemaExamples: ['/movies'] }),
          is4k: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          minimumAvailability: Schema.String.annotate({ jsonSchemaExamples: ['In Cinema'] }),
          isDefault: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          externalUrl: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['http://radarr.example.com'] }),
          ),
          syncEnabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          preventSearch: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RadarrSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsRadarrRadarrId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ radarrId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(RadarrSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsRadarrRadarrIdProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ radarrId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ServiceProfileSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsSonarr: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SonarrSettingsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsSonarr: t.procedure
    .input(Schema.toStandardSchemaV1(SonarrSettingsSchema))
    .output(Schema.toStandardSchemaV1(SonarrSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsSonarrTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hostname: Schema.String.annotate({ jsonSchemaExamples: ['127.0.0.1'] }),
          port: Schema.Number.annotate({ jsonSchemaExamples: [8989] }),
          apiKey: Schema.String.annotate({ jsonSchemaExamples: ['yourapikey'] }),
          useSsl: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          baseUrl: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ profiles: Schema.optionalKey(Schema.Array(ServiceProfileSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsSonarrSonarrId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sonarrId: Schema.Number.check(Schema.isInt()),
          id: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [0], readOnly: true }),
          ),
          name: Schema.String.annotate({ jsonSchemaExamples: ['Sonarr Main'] }),
          hostname: Schema.String.annotate({ jsonSchemaExamples: ['127.0.0.1'] }),
          port: Schema.Number.annotate({ jsonSchemaExamples: [8989] }),
          apiKey: Schema.String.annotate({ jsonSchemaExamples: ['exampleapikey'] }),
          useSsl: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          baseUrl: Schema.optionalKey(Schema.String),
          activeProfileId: Schema.Number.annotate({ jsonSchemaExamples: [1] }),
          activeProfileName: Schema.String.annotate({ jsonSchemaExamples: ['720p/1080p'] }),
          activeDirectory: Schema.String.annotate({ jsonSchemaExamples: ['/tv/'] }),
          activeLanguageProfileId: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [1] }),
          ),
          activeAnimeProfileId: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          activeAnimeLanguageProfileId: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          activeAnimeProfileName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['720p/1080p'] }),
          ),
          activeAnimeDirectory: Schema.optionalKey(Schema.NullOr(Schema.String)),
          is4k: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          enableSeasonFolders: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          isDefault: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          externalUrl: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['http://radarr.example.com'] }),
          ),
          syncEnabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          preventSearch: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SonarrSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsSonarrSonarrId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ sonarrId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(SonarrSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsPublic: t.procedure
    .output(Schema.toStandardSchemaV1(PublicSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsInitialize: t.procedure
    .output(Schema.toStandardSchemaV1(PublicSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsJobs: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(JobSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsJobsJobIdRun: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })))
    .output(Schema.toStandardSchemaV1(JobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsJobsJobIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })))
    .output(Schema.toStandardSchemaV1(JobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsJobsJobIdSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String,
          schedule: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['0 */5 * * * *'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCache: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageCache: Schema.optionalKey(
            Schema.Struct({
              tmdb: Schema.optionalKey(
                Schema.Struct({
                  size: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [123456] }),
                  ),
                  imageCount: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [123] }),
                  ),
                }),
              ),
            }),
          ),
          apiCaches: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['cache-id'] }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['cache name'] }),
                ),
                stats: Schema.optionalKey(
                  Schema.Struct({
                    hits: Schema.optionalKey(Schema.Number),
                    misses: Schema.optionalKey(Schema.Number),
                    keys: Schema.optionalKey(Schema.Number),
                    ksize: Schema.optionalKey(Schema.Number),
                    vsize: Schema.optionalKey(Schema.Number),
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsCacheCacheIdFlush: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cacheId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          take: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [25] }),
          ),
          skip: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0] }),
          ),
          filter: Schema.NullOr(Schema.Literals(['debug', 'info', 'warn', 'error'])).pipe(
            Schema.withDecodingDefault(Effect.succeed('debug')),
          ),
          search: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['plex'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['server'] })),
            level: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['info'] })),
            message: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Server ready on port 5055'] }),
            ),
            timestamp: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['2020-12-15T16:20:00.069Z'] }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsNotificationsEmail: t.procedure
    .output(Schema.toStandardSchemaV1(NotificationEmailSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsEmail: t.procedure
    .input(Schema.toStandardSchemaV1(NotificationEmailSettingsSchema))
    .output(Schema.toStandardSchemaV1(NotificationEmailSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsEmailTest: t.procedure
    .input(Schema.toStandardSchemaV1(NotificationEmailSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsNotificationsDiscord: t.procedure
    .output(Schema.toStandardSchemaV1(DiscordSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsDiscord: t.procedure
    .input(Schema.toStandardSchemaV1(DiscordSettingsSchema))
    .output(Schema.toStandardSchemaV1(DiscordSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsDiscordTest: t.procedure
    .input(Schema.toStandardSchemaV1(DiscordSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsNotificationsLunasea: t.procedure
    .output(Schema.toStandardSchemaV1(LunaSeaSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsLunasea: t.procedure
    .input(Schema.toStandardSchemaV1(LunaSeaSettingsSchema))
    .output(Schema.toStandardSchemaV1(LunaSeaSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsLunaseaTest: t.procedure
    .input(Schema.toStandardSchemaV1(LunaSeaSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsNotificationsPushbullet: t.procedure
    .output(Schema.toStandardSchemaV1(PushbulletSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsPushbullet: t.procedure
    .input(Schema.toStandardSchemaV1(PushbulletSettingsSchema))
    .output(Schema.toStandardSchemaV1(PushbulletSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsPushbulletTest: t.procedure
    .input(Schema.toStandardSchemaV1(PushbulletSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsNotificationsPushover: t.procedure
    .output(Schema.toStandardSchemaV1(PushoverSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsPushover: t.procedure
    .input(Schema.toStandardSchemaV1(PushoverSettingsSchema))
    .output(Schema.toStandardSchemaV1(PushoverSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsPushoverTest: t.procedure
    .input(Schema.toStandardSchemaV1(PushoverSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsNotificationsPushoverSounds: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsNotificationsGotify: t.procedure
    .output(Schema.toStandardSchemaV1(GotifySettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsGotify: t.procedure
    .input(Schema.toStandardSchemaV1(GotifySettingsSchema))
    .output(Schema.toStandardSchemaV1(GotifySettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsGotifyTest: t.procedure
    .input(Schema.toStandardSchemaV1(GotifySettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsNotificationsSlack: t.procedure
    .output(Schema.toStandardSchemaV1(SlackSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsSlack: t.procedure
    .input(Schema.toStandardSchemaV1(SlackSettingsSchema))
    .output(Schema.toStandardSchemaV1(SlackSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsSlackTest: t.procedure
    .input(Schema.toStandardSchemaV1(SlackSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsNotificationsTelegram: t.procedure
    .output(Schema.toStandardSchemaV1(TelegramSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsTelegram: t.procedure
    .input(Schema.toStandardSchemaV1(TelegramSettingsSchema))
    .output(Schema.toStandardSchemaV1(TelegramSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsTelegramTest: t.procedure
    .input(Schema.toStandardSchemaV1(TelegramSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsNotificationsWebpush: t.procedure
    .output(Schema.toStandardSchemaV1(WebPushSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsWebpush: t.procedure
    .input(Schema.toStandardSchemaV1(WebPushSettingsSchema))
    .output(Schema.toStandardSchemaV1(WebPushSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsWebpushTest: t.procedure
    .input(Schema.toStandardSchemaV1(WebPushSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsNotificationsWebhook: t.procedure
    .output(Schema.toStandardSchemaV1(WebhookSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookSettingsSchema))
    .output(Schema.toStandardSchemaV1(WebhookSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsWebhookTest: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsDiscover: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DiscoverSliderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsDiscover: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(DiscoverSliderSchema)))
    .output(Schema.toStandardSchemaV1(Schema.Array(DiscoverSliderSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsDiscoverSliderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sliderId: Schema.Number,
          title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Slider Title'] }),
          ),
          type: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          data: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DiscoverSliderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsDiscoverSliderId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sliderId: Schema.Number })))
    .output(Schema.toStandardSchemaV1(DiscoverSliderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsDiscoverAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['New Slider'] })),
          type: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          data: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DiscoverSliderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsDiscoverReset: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsAbout: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1.0.0'] })),
          totalRequests: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          totalMediaItems: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [100] }),
          ),
          tz: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Asia/Tokyo'] }),
          ),
          appDataPath: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/app/config'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
