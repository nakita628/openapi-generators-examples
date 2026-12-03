import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(
      z.object({
        sync: z.string().nullable().exactOptional(),
        enable: z.string().nullable().exactOptional(),
      }),
    )
    .output(z.array(PlexLibrarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsPlexSync: t.procedure
    .output(
      z.object({
        running: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        progress: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        total: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        currentLibrary: PlexLibrarySchema.exactOptional(),
        libraries: z.array(PlexLibrarySchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsPlexSync: t.procedure
    .input(
      z.object({
        cancel: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        start: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        running: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        progress: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        total: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        currentLibrary: PlexLibrarySchema.exactOptional(),
        libraries: z.array(PlexLibrarySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsPlexDevicesServers: t.procedure.output(z.array(PlexDeviceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsPlexUsers: t.procedure
    .output(
      z.array(
        z.object({
          id: z.string().exactOptional(),
          title: z.string().exactOptional(),
          username: z.string().exactOptional(),
          email: z.string().exactOptional(),
          thumb: z.string().exactOptional(),
        }),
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
  getSettingsRadarr: t.procedure.output(z.array(RadarrSettingsSchema)).query(() => {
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
      z.object({
        hostname: z.string().meta({ examples: ['127.0.0.1'] }),
        port: z.number().meta({ examples: [7878] }),
        apiKey: z.string().meta({ examples: ['yourapikey'] }),
        useSsl: z.boolean().meta({ examples: [false] }),
        baseUrl: z.string().exactOptional(),
      }),
    )
    .output(z.object({ profiles: z.array(ServiceProfileSchema).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsRadarrRadarrId: t.procedure
    .input(
      z.object({
        radarrId: z.int(),
        id: z
          .number()
          .meta({ examples: [0], readOnly: true })
          .exactOptional(),
        name: z.string().meta({ examples: ['Radarr Main'] }),
        hostname: z.string().meta({ examples: ['127.0.0.1'] }),
        port: z.number().meta({ examples: [7878] }),
        apiKey: z.string().meta({ examples: ['exampleapikey'] }),
        useSsl: z.boolean().meta({ examples: [false] }),
        baseUrl: z.string().exactOptional(),
        activeProfileId: z.number().meta({ examples: [1] }),
        activeProfileName: z.string().meta({ examples: ['720p/1080p'] }),
        activeDirectory: z.string().meta({ examples: ['/movies'] }),
        is4k: z.boolean().meta({ examples: [false] }),
        minimumAvailability: z.string().meta({ examples: ['In Cinema'] }),
        isDefault: z.boolean().meta({ examples: [false] }),
        externalUrl: z
          .string()
          .meta({ examples: ['http://radarr.example.com'] })
          .exactOptional(),
        syncEnabled: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        preventSearch: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(RadarrSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsRadarrRadarrId: t.procedure
    .input(z.object({ radarrId: z.int() }))
    .output(RadarrSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsRadarrRadarrIdProfiles: t.procedure
    .input(z.object({ radarrId: z.int() }))
    .output(z.array(ServiceProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsSonarr: t.procedure.output(z.array(SonarrSettingsSchema)).query(() => {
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
      z.object({
        hostname: z.string().meta({ examples: ['127.0.0.1'] }),
        port: z.number().meta({ examples: [8989] }),
        apiKey: z.string().meta({ examples: ['yourapikey'] }),
        useSsl: z.boolean().meta({ examples: [false] }),
        baseUrl: z.string().exactOptional(),
      }),
    )
    .output(z.object({ profiles: z.array(ServiceProfileSchema).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsSonarrSonarrId: t.procedure
    .input(
      z.object({
        sonarrId: z.int(),
        id: z
          .number()
          .meta({ examples: [0], readOnly: true })
          .exactOptional(),
        name: z.string().meta({ examples: ['Sonarr Main'] }),
        hostname: z.string().meta({ examples: ['127.0.0.1'] }),
        port: z.number().meta({ examples: [8989] }),
        apiKey: z.string().meta({ examples: ['exampleapikey'] }),
        useSsl: z.boolean().meta({ examples: [false] }),
        baseUrl: z.string().exactOptional(),
        activeProfileId: z.number().meta({ examples: [1] }),
        activeProfileName: z.string().meta({ examples: ['720p/1080p'] }),
        activeDirectory: z.string().meta({ examples: ['/tv/'] }),
        activeLanguageProfileId: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        activeAnimeProfileId: z.number().nullable().exactOptional(),
        activeAnimeLanguageProfileId: z.number().nullable().exactOptional(),
        activeAnimeProfileName: z
          .string()
          .nullable()
          .meta({ examples: ['720p/1080p'] })
          .exactOptional(),
        activeAnimeDirectory: z.string().nullable().exactOptional(),
        is4k: z.boolean().meta({ examples: [false] }),
        enableSeasonFolders: z.boolean().meta({ examples: [false] }),
        isDefault: z.boolean().meta({ examples: [false] }),
        externalUrl: z
          .string()
          .meta({ examples: ['http://radarr.example.com'] })
          .exactOptional(),
        syncEnabled: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        preventSearch: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(SonarrSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsSonarrSonarrId: t.procedure
    .input(z.object({ sonarrId: z.int() }))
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
  getSettingsJobs: t.procedure.output(z.array(JobSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsJobsJobIdRun: t.procedure
    .input(z.object({ jobId: z.string() }))
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsJobsJobIdCancel: t.procedure
    .input(z.object({ jobId: z.string() }))
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsJobsJobIdSchedule: t.procedure
    .input(
      z.object({
        jobId: z.string(),
        schedule: z
          .string()
          .meta({ examples: ['0 */5 * * * *'] })
          .exactOptional(),
      }),
    )
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCache: t.procedure
    .output(
      z.object({
        imageCache: z
          .object({
            tmdb: z
              .object({
                size: z
                  .number()
                  .meta({ examples: [123456] })
                  .exactOptional(),
                imageCount: z
                  .number()
                  .meta({ examples: [123] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        apiCaches: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['cache-id'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['cache name'] })
                .exactOptional(),
              stats: z
                .object({
                  hits: z.number().exactOptional(),
                  misses: z.number().exactOptional(),
                  keys: z.number().exactOptional(),
                  ksize: z.number().exactOptional(),
                  vsize: z.number().exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsCacheCacheIdFlush: t.procedure
    .input(z.object({ cacheId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsLogs: t.procedure
    .input(
      z.object({
        take: z
          .number()
          .nullable()
          .meta({ examples: [25] })
          .exactOptional(),
        skip: z
          .number()
          .nullable()
          .meta({ examples: [0] })
          .exactOptional(),
        filter: z
          .enum(['debug', 'info', 'warn', 'error'])
          .nullable()
          .default('debug')
          .exactOptional(),
        search: z
          .string()
          .nullable()
          .meta({ examples: ['plex'] })
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          label: z
            .string()
            .meta({ examples: ['server'] })
            .exactOptional(),
          level: z
            .string()
            .meta({ examples: ['info'] })
            .exactOptional(),
          message: z
            .string()
            .meta({ examples: ['Server ready on port 5055'] })
            .exactOptional(),
          timestamp: z
            .string()
            .meta({ examples: ['2020-12-15T16:20:00.069Z'] })
            .exactOptional(),
        }),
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
    .input(z.object({ token: z.string() }))
    .output(
      z.array(
        z.object({ name: z.string().exactOptional(), description: z.string().exactOptional() }),
      ),
    )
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
  getSettingsDiscover: t.procedure.output(z.array(DiscoverSliderSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsDiscover: t.procedure
    .input(z.array(DiscoverSliderSchema))
    .output(z.array(DiscoverSliderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsDiscoverSliderId: t.procedure
    .input(
      z.object({
        sliderId: z.number(),
        title: z
          .string()
          .meta({ examples: ['Slider Title'] })
          .exactOptional(),
        type: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
      }),
    )
    .output(DiscoverSliderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsDiscoverSliderId: t.procedure
    .input(z.object({ sliderId: z.number() }))
    .output(DiscoverSliderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsDiscoverAdd: t.procedure
    .input(
      z.object({
        title: z
          .string()
          .meta({ examples: ['New Slider'] })
          .exactOptional(),
        type: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
      }),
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
      z.object({
        version: z
          .string()
          .meta({ examples: ['1.0.0'] })
          .exactOptional(),
        totalRequests: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        totalMediaItems: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        tz: z
          .string()
          .nullable()
          .meta({ examples: ['Asia/Tokyo'] })
          .exactOptional(),
        appDataPath: z
          .string()
          .meta({ examples: ['/app/config'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
