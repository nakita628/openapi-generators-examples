import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getSettingsMain: t.procedure.output(MainSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsMain: t.procedure
    .input(MainSettingsSchema)
    .output(MainSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsMainRegenerate: t.procedure.output(MainSettingsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsPlex: t.procedure.output(PlexSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsPlex: t.procedure
    .input(PlexSettingsSchema)
    .output(PlexSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsPlexLibrary: t.procedure
    .input(v.partial(v.object({ sync: v.nullable(v.string()), enable: v.nullable(v.string()) })))
    .output(v.array(PlexLibrarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsPlexSync: t.procedure
    .output(
      v.partial(
        v.object({
          running: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          progress: v.pipe(v.number(), v.metadata({ examples: [0] })),
          total: v.pipe(v.number(), v.metadata({ examples: [100] })),
          currentLibrary: PlexLibrarySchema,
          libraries: v.array(PlexLibrarySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsPlexSync: t.procedure
    .input(
      v.partial(
        v.object({
          cancel: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          start: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          running: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          progress: v.pipe(v.number(), v.metadata({ examples: [0] })),
          total: v.pipe(v.number(), v.metadata({ examples: [100] })),
          currentLibrary: PlexLibrarySchema,
          libraries: v.array(PlexLibrarySchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsPlexDevicesServers: t.procedure.output(v.array(PlexDeviceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsPlexUsers: t.procedure
    .output(
      v.array(
        v.partial(
          v.object({
            id: v.string(),
            title: v.string(),
            username: v.string(),
            email: v.string(),
            thumb: v.string(),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsTautulli: t.procedure.output(TautulliSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsTautulli: t.procedure
    .input(TautulliSettingsSchema)
    .output(TautulliSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsRadarr: t.procedure.output(v.array(RadarrSettingsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsRadarr: t.procedure
    .input(RadarrSettingsSchema)
    .output(RadarrSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsRadarrTest: t.procedure
    .input(
      v.object({
        hostname: v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1'] })),
        port: v.pipe(v.number(), v.metadata({ examples: [7878] })),
        apiKey: v.pipe(v.string(), v.metadata({ examples: ['yourapikey'] })),
        useSsl: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        baseUrl: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ profiles: v.array(ServiceProfileSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsRadarrRadarrId: t.procedure
    .input(
      v.object({
        radarrId: v.pipe(v.number(), v.integer()),
        id: v.optional(v.pipe(v.number(), v.metadata({ examples: [0], readOnly: true }))),
        name: v.pipe(v.string(), v.metadata({ examples: ['Radarr Main'] })),
        hostname: v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1'] })),
        port: v.pipe(v.number(), v.metadata({ examples: [7878] })),
        apiKey: v.pipe(v.string(), v.metadata({ examples: ['exampleapikey'] })),
        useSsl: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        baseUrl: v.optional(v.string()),
        activeProfileId: v.pipe(v.number(), v.metadata({ examples: [1] })),
        activeProfileName: v.pipe(v.string(), v.metadata({ examples: ['720p/1080p'] })),
        activeDirectory: v.pipe(v.string(), v.metadata({ examples: ['/movies'] })),
        is4k: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        minimumAvailability: v.pipe(v.string(), v.metadata({ examples: ['In Cinema'] })),
        isDefault: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        externalUrl: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['http://radarr.example.com'] })),
        ),
        syncEnabled: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        preventSearch: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(RadarrSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsRadarrRadarrId: t.procedure
    .input(v.object({ radarrId: v.pipe(v.number(), v.integer()) }))
    .output(RadarrSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsRadarrRadarrIdProfiles: t.procedure
    .input(v.object({ radarrId: v.pipe(v.number(), v.integer()) }))
    .output(v.array(ServiceProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsSonarr: t.procedure.output(v.array(SonarrSettingsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsSonarr: t.procedure
    .input(SonarrSettingsSchema)
    .output(SonarrSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsSonarrTest: t.procedure
    .input(
      v.object({
        hostname: v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1'] })),
        port: v.pipe(v.number(), v.metadata({ examples: [8989] })),
        apiKey: v.pipe(v.string(), v.metadata({ examples: ['yourapikey'] })),
        useSsl: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        baseUrl: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ profiles: v.array(ServiceProfileSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsSonarrSonarrId: t.procedure
    .input(
      v.object({
        sonarrId: v.pipe(v.number(), v.integer()),
        id: v.optional(v.pipe(v.number(), v.metadata({ examples: [0], readOnly: true }))),
        name: v.pipe(v.string(), v.metadata({ examples: ['Sonarr Main'] })),
        hostname: v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1'] })),
        port: v.pipe(v.number(), v.metadata({ examples: [8989] })),
        apiKey: v.pipe(v.string(), v.metadata({ examples: ['exampleapikey'] })),
        useSsl: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        baseUrl: v.optional(v.string()),
        activeProfileId: v.pipe(v.number(), v.metadata({ examples: [1] })),
        activeProfileName: v.pipe(v.string(), v.metadata({ examples: ['720p/1080p'] })),
        activeDirectory: v.pipe(v.string(), v.metadata({ examples: ['/tv/'] })),
        activeLanguageProfileId: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        activeAnimeProfileId: v.optional(v.nullable(v.number())),
        activeAnimeLanguageProfileId: v.optional(v.nullable(v.number())),
        activeAnimeProfileName: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['720p/1080p'] })),
        ),
        activeAnimeDirectory: v.optional(v.nullable(v.string())),
        is4k: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        enableSeasonFolders: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        isDefault: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        externalUrl: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['http://radarr.example.com'] })),
        ),
        syncEnabled: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        preventSearch: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(SonarrSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsSonarrSonarrId: t.procedure
    .input(v.object({ sonarrId: v.pipe(v.number(), v.integer()) }))
    .output(SonarrSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsPublic: t.procedure.output(PublicSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsInitialize: t.procedure.output(PublicSettingsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsJobs: t.procedure.output(v.array(JobSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsJobsJobIdRun: t.procedure
    .input(v.object({ jobId: v.string() }))
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsJobsJobIdCancel: t.procedure
    .input(v.object({ jobId: v.string() }))
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsJobsJobIdSchedule: t.procedure
    .input(
      v.object({
        jobId: v.string(),
        schedule: v.optional(v.pipe(v.string(), v.metadata({ examples: ['0 */5 * * * *'] }))),
      }),
    )
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCache: t.procedure
    .output(
      v.partial(
        v.object({
          imageCache: v.partial(
            v.object({
              tmdb: v.partial(
                v.object({
                  size: v.pipe(v.number(), v.metadata({ examples: [123456] })),
                  imageCount: v.pipe(v.number(), v.metadata({ examples: [123] })),
                }),
              ),
            }),
          ),
          apiCaches: v.array(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.metadata({ examples: ['cache-id'] })),
                name: v.pipe(v.string(), v.metadata({ examples: ['cache name'] })),
                stats: v.partial(
                  v.object({
                    hits: v.number(),
                    misses: v.number(),
                    keys: v.number(),
                    ksize: v.number(),
                    vsize: v.number(),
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
    .input(v.object({ cacheId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsLogs: t.procedure
    .input(
      v.object({
        take: v.optional(v.pipe(v.nullable(v.number()), v.metadata({ examples: [25] }))),
        skip: v.optional(v.pipe(v.nullable(v.number()), v.metadata({ examples: [0] }))),
        filter: v.optional(v.nullable(v.picklist(['debug', 'info', 'warn', 'error'])), 'debug'),
        search: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['plex'] }))),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            label: v.pipe(v.string(), v.metadata({ examples: ['server'] })),
            level: v.pipe(v.string(), v.metadata({ examples: ['info'] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['Server ready on port 5055'] })),
            timestamp: v.pipe(v.string(), v.metadata({ examples: ['2020-12-15T16:20:00.069Z'] })),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsNotificationsEmail: t.procedure.output(NotificationEmailSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsNotificationsEmail: t.procedure
    .input(NotificationEmailSettingsSchema)
    .output(NotificationEmailSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsEmailTest: t.procedure
    .input(NotificationEmailSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsNotificationsDiscord: t.procedure.output(DiscordSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsNotificationsDiscord: t.procedure
    .input(DiscordSettingsSchema)
    .output(DiscordSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsDiscordTest: t.procedure.input(DiscordSettingsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsNotificationsLunasea: t.procedure.output(LunaSeaSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsNotificationsLunasea: t.procedure
    .input(LunaSeaSettingsSchema)
    .output(LunaSeaSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsLunaseaTest: t.procedure.input(LunaSeaSettingsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsNotificationsPushbullet: t.procedure.output(PushbulletSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsNotificationsPushbullet: t.procedure
    .input(PushbulletSettingsSchema)
    .output(PushbulletSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsPushbulletTest: t.procedure
    .input(PushbulletSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsNotificationsPushover: t.procedure.output(PushoverSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsNotificationsPushover: t.procedure
    .input(PushoverSettingsSchema)
    .output(PushoverSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsPushoverTest: t.procedure.input(PushoverSettingsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsNotificationsPushoverSounds: t.procedure
    .input(v.object({ token: v.string() }))
    .output(v.array(v.partial(v.object({ name: v.string(), description: v.string() }))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsNotificationsGotify: t.procedure.output(GotifySettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsNotificationsGotify: t.procedure
    .input(GotifySettingsSchema)
    .output(GotifySettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsGotifyTest: t.procedure.input(GotifySettingsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsNotificationsSlack: t.procedure.output(SlackSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsNotificationsSlack: t.procedure
    .input(SlackSettingsSchema)
    .output(SlackSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsSlackTest: t.procedure.input(SlackSettingsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsNotificationsTelegram: t.procedure.output(TelegramSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsNotificationsTelegram: t.procedure
    .input(TelegramSettingsSchema)
    .output(TelegramSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsTelegramTest: t.procedure.input(TelegramSettingsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsNotificationsWebpush: t.procedure.output(WebPushSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsNotificationsWebpush: t.procedure
    .input(WebPushSettingsSchema)
    .output(WebPushSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsWebpushTest: t.procedure.input(WebPushSettingsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsNotificationsWebhook: t.procedure.output(WebhookSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsNotificationsWebhook: t.procedure
    .input(WebhookSettingsSchema)
    .output(WebhookSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsNotificationsWebhookTest: t.procedure.input(WebhookSettingsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsDiscover: t.procedure.output(v.array(DiscoverSliderSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsDiscover: t.procedure
    .input(v.array(DiscoverSliderSchema))
    .output(v.array(DiscoverSliderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsDiscoverSliderId: t.procedure
    .input(
      v.object({
        sliderId: v.number(),
        title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Slider Title'] }))),
        type: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        data: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
      }),
    )
    .output(DiscoverSliderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsDiscoverSliderId: t.procedure
    .input(v.object({ sliderId: v.number() }))
    .output(DiscoverSliderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsDiscoverAdd: t.procedure
    .input(
      v.partial(
        v.object({
          title: v.pipe(v.string(), v.metadata({ examples: ['New Slider'] })),
          type: v.pipe(v.number(), v.metadata({ examples: [1] })),
          data: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        }),
      ),
    )
    .output(DiscoverSliderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsDiscoverReset: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsAbout: t.procedure
    .output(
      v.partial(
        v.object({
          version: v.pipe(v.string(), v.metadata({ examples: ['1.0.0'] })),
          totalRequests: v.pipe(v.number(), v.metadata({ examples: [100] })),
          totalMediaItems: v.pipe(v.number(), v.metadata({ examples: [100] })),
          tz: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Asia/Tokyo'] })),
          appDataPath: v.pipe(v.string(), v.metadata({ examples: ['/app/config'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
