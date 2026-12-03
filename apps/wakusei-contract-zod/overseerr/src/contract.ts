import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CollectionSchema,
  CompanySchema,
  CreditCastSchema,
  CreditCrewSchema,
  DiscordSettingsSchema,
  DiscoverSliderSchema,
  GenreSchema,
  GotifySettingsSchema,
  IssueCommentSchema,
  IssueSchema,
  JobSchema,
  KeywordSchema,
  LunaSeaSettingsSchema,
  MainSettingsSchema,
  MediaInfoSchema,
  MediaRequestSchema,
  MovieDetailsSchema,
  MovieResultSchema,
  NetworkSchema,
  NotificationAgentTypesSchema,
  NotificationEmailSettingsSchema,
  PageInfoSchema,
  PersonDetailsSchema,
  PersonResultSchema,
  PlexDeviceSchema,
  PlexLibrarySchema,
  PlexSettingsSchema,
  ProductionCompanySchema,
  PublicSettingsSchema,
  PushbulletSettingsSchema,
  PushoverSettingsSchema,
  RadarrSettingsSchema,
  SeasonSchema,
  ServiceProfileSchema,
  SlackSettingsSchema,
  SonarrSeriesSchema,
  SonarrSettingsSchema,
  SpokenLanguageSchema,
  TautulliSettingsSchema,
  TelegramSettingsSchema,
  TvDetailsSchema,
  TvResultSchema,
  UserSchema,
  UserSettingsNotificationsSchema,
  WatchProviderDetailsSchema,
  WatchProviderRegionSchema,
  WebPushSettingsSchema,
  WebhookSettingsSchema,
} from './components'

export const contract = {
  getStatus: oc
    .route({
      method: 'GET',
      path: '/status',
      tags: ['public'],
      summary: 'Get Overseerr status',
      description: 'Returns the current Overseerr status in a JSON object.',
      successDescription: 'Returned status',
    })
    .output(
      z.object({
        version: z
          .string()
          .meta({ examples: ['1.0.0'] })
          .exactOptional(),
        commitTag: z.string().exactOptional(),
        updateAvailable: z.boolean().exactOptional(),
        commitsBehind: z.number().exactOptional(),
        restartRequired: z.boolean().exactOptional(),
      }),
    ),
  getStatusAppdata: oc
    .route({
      method: 'GET',
      path: '/status/appdata',
      tags: ['public'],
      summary: 'Get application data volume status',
      description:
        'For Docker installs, returns whether or not the volume mount was configured properly. Always returns true for non-Docker installs.',
      successDescription: 'Application data volume status and path',
    })
    .output(
      z.object({
        appData: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        appDataPath: z
          .string()
          .meta({ examples: ['/app/config'] })
          .exactOptional(),
      }),
    ),
  getSettingsMain: oc
    .route({
      method: 'GET',
      path: '/settings/main',
      tags: ['settings'],
      summary: 'Get main settings',
      description: 'Retrieves all main settings in a JSON object.',
    })
    .output(MainSettingsSchema),
  postSettingsMain: oc
    .route({
      method: 'POST',
      path: '/settings/main',
      tags: ['settings'],
      summary: 'Update main settings',
      description: 'Updates main settings with the provided values.',
      successDescription: 'Values were sucessfully updated',
    })
    .input(MainSettingsSchema)
    .output(MainSettingsSchema),
  postSettingsMainRegenerate: oc
    .route({
      method: 'POST',
      path: '/settings/main/regenerate',
      tags: ['settings'],
      summary: 'Get main settings with newly-generated API key',
      description: 'Returns main settings in a JSON object, using the new API key.',
    })
    .output(MainSettingsSchema),
  getSettingsPlex: oc
    .route({
      method: 'GET',
      path: '/settings/plex',
      tags: ['settings'],
      summary: 'Get Plex settings',
      description: 'Retrieves current Plex settings.',
    })
    .output(PlexSettingsSchema),
  postSettingsPlex: oc
    .route({
      method: 'POST',
      path: '/settings/plex',
      tags: ['settings'],
      summary: 'Update Plex settings',
      description: 'Updates Plex settings with the provided values.',
      successDescription: 'Values were successfully updated',
    })
    .input(PlexSettingsSchema)
    .output(PlexSettingsSchema),
  getSettingsPlexLibrary: oc
    .route({
      method: 'GET',
      path: '/settings/plex/library',
      tags: ['settings'],
      summary: 'Get Plex libraries',
      description: 'Returns a list of Plex libraries in a JSON array.',
      successDescription: 'Plex libraries returned',
    })
    .input(
      z.object({
        sync: z.string().nullable().exactOptional(),
        enable: z.string().nullable().exactOptional(),
      }),
    )
    .output(z.array(PlexLibrarySchema)),
  getSettingsPlexSync: oc
    .route({
      method: 'GET',
      path: '/settings/plex/sync',
      tags: ['settings'],
      summary: 'Get status of full Plex library scan',
      description: 'Returns scan progress in a JSON array.',
      successDescription: 'Status of Plex scan',
    })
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
    ),
  postSettingsPlexSync: oc
    .route({
      method: 'POST',
      path: '/settings/plex/sync',
      tags: ['settings'],
      summary: 'Start full Plex library scan',
      description: 'Runs a full Plex library scan and returns the progress in a JSON array.',
      successDescription: 'Status of Plex scan',
    })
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
    ),
  getSettingsPlexDevicesServers: oc
    .route({
      method: 'GET',
      path: '/settings/plex/devices/servers',
      tags: ['settings'],
      summary: "Gets the user's available Plex servers",
      description: 'Returns a list of available Plex servers and their connectivity state',
    })
    .output(z.array(PlexDeviceSchema)),
  getSettingsPlexUsers: oc
    .route({
      method: 'GET',
      path: '/settings/plex/users',
      tags: ['settings', 'users'],
      summary: 'Get Plex users',
      description:
        'Returns a list of Plex users in a JSON array.\n\nRequires the `MANAGE_USERS` permission.\n',
      successDescription: 'Plex users',
    })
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
    ),
  getSettingsTautulli: oc
    .route({
      method: 'GET',
      path: '/settings/tautulli',
      tags: ['settings'],
      summary: 'Get Tautulli settings',
      description: 'Retrieves current Tautulli settings.',
    })
    .output(TautulliSettingsSchema),
  postSettingsTautulli: oc
    .route({
      method: 'POST',
      path: '/settings/tautulli',
      tags: ['settings'],
      summary: 'Update Tautulli settings',
      description: 'Updates Tautulli settings with the provided values.',
      successDescription: 'Values were successfully updated',
    })
    .input(TautulliSettingsSchema)
    .output(TautulliSettingsSchema),
  getSettingsRadarr: oc
    .route({
      method: 'GET',
      path: '/settings/radarr',
      tags: ['settings'],
      summary: 'Get Radarr settings',
      description: 'Returns all Radarr settings in a JSON array.',
      successDescription: 'Values were returned',
    })
    .output(z.array(RadarrSettingsSchema)),
  postSettingsRadarr: oc
    .route({
      method: 'POST',
      path: '/settings/radarr',
      tags: ['settings'],
      summary: 'Create Radarr instance',
      description: 'Creates a new Radarr instance from the request body.',
      successStatus: 201,
      successDescription: 'New Radarr instance created',
    })
    .input(RadarrSettingsSchema)
    .output(RadarrSettingsSchema),
  postSettingsRadarrTest: oc
    .route({
      method: 'POST',
      path: '/settings/radarr/test',
      tags: ['settings'],
      summary: 'Test Radarr configuration',
      description:
        'Tests if the Radarr configuration is valid. Returns profiles and root folders on success.',
      successDescription: 'Succesfully connected to Radarr instance',
    })
    .input(
      z.object({
        hostname: z.string().meta({ examples: ['127.0.0.1'] }),
        port: z.number().meta({ examples: [7878] }),
        apiKey: z.string().meta({ examples: ['yourapikey'] }),
        useSsl: z.boolean().meta({ examples: [false] }),
        baseUrl: z.string().exactOptional(),
      }),
    )
    .output(z.object({ profiles: z.array(ServiceProfileSchema).exactOptional() })),
  putSettingsRadarrRadarrId: oc
    .route({
      method: 'PUT',
      path: '/settings/radarr/{radarrId}',
      tags: ['settings'],
      summary: 'Update Radarr instance',
      description: 'Updates an existing Radarr instance with the provided values.',
      successDescription: 'Radarr instance updated',
    })
    .input(
      z.object({
        radarrId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
    .output(RadarrSettingsSchema),
  deleteSettingsRadarrRadarrId: oc
    .route({
      method: 'DELETE',
      path: '/settings/radarr/{radarrId}',
      tags: ['settings'],
      summary: 'Delete Radarr instance',
      description: 'Deletes an existing Radarr instance based on the radarrId parameter.',
      successDescription: 'Radarr instance updated',
    })
    .input(
      z.object({
        radarrId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(RadarrSettingsSchema),
  getSettingsRadarrRadarrIdProfiles: oc
    .route({
      method: 'GET',
      path: '/settings/radarr/{radarrId}/profiles',
      tags: ['settings'],
      summary: 'Get available Radarr profiles',
      description:
        'Returns a list of profiles available on the Radarr server instance in a JSON array.',
      successDescription: 'Returned list of profiles',
    })
    .input(
      z.object({
        radarrId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(ServiceProfileSchema)),
  getSettingsSonarr: oc
    .route({
      method: 'GET',
      path: '/settings/sonarr',
      tags: ['settings'],
      summary: 'Get Sonarr settings',
      description: 'Returns all Sonarr settings in a JSON array.',
      successDescription: 'Values were returned',
    })
    .output(z.array(SonarrSettingsSchema)),
  postSettingsSonarr: oc
    .route({
      method: 'POST',
      path: '/settings/sonarr',
      tags: ['settings'],
      summary: 'Create Sonarr instance',
      description: 'Creates a new Sonarr instance from the request body.',
      successStatus: 201,
      successDescription: 'New Sonarr instance created',
    })
    .input(SonarrSettingsSchema)
    .output(SonarrSettingsSchema),
  postSettingsSonarrTest: oc
    .route({
      method: 'POST',
      path: '/settings/sonarr/test',
      tags: ['settings'],
      summary: 'Test Sonarr configuration',
      description:
        'Tests if the Sonarr configuration is valid. Returns profiles and root folders on success.',
      successDescription: 'Succesfully connected to Sonarr instance',
    })
    .input(
      z.object({
        hostname: z.string().meta({ examples: ['127.0.0.1'] }),
        port: z.number().meta({ examples: [8989] }),
        apiKey: z.string().meta({ examples: ['yourapikey'] }),
        useSsl: z.boolean().meta({ examples: [false] }),
        baseUrl: z.string().exactOptional(),
      }),
    )
    .output(z.object({ profiles: z.array(ServiceProfileSchema).exactOptional() })),
  putSettingsSonarrSonarrId: oc
    .route({
      method: 'PUT',
      path: '/settings/sonarr/{sonarrId}',
      tags: ['settings'],
      summary: 'Update Sonarr instance',
      description: 'Updates an existing Sonarr instance with the provided values.',
      successDescription: 'Sonarr instance updated',
    })
    .input(
      z.object({
        sonarrId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
    .output(SonarrSettingsSchema),
  deleteSettingsSonarrSonarrId: oc
    .route({
      method: 'DELETE',
      path: '/settings/sonarr/{sonarrId}',
      tags: ['settings'],
      summary: 'Delete Sonarr instance',
      description: 'Deletes an existing Sonarr instance based on the sonarrId parameter.',
      successDescription: 'Sonarr instance updated',
    })
    .input(
      z.object({
        sonarrId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(SonarrSettingsSchema),
  getSettingsPublic: oc
    .route({
      method: 'GET',
      path: '/settings/public',
      tags: ['settings'],
      summary: 'Get public settings',
      description:
        'Returns settings that are not protected or sensitive. Mainly used to determine if the application has been configured for the first time.',
      successDescription: 'Public settings returned',
    })
    .output(PublicSettingsSchema),
  postSettingsInitialize: oc
    .route({
      method: 'POST',
      path: '/settings/initialize',
      tags: ['settings'],
      summary: 'Initialize application',
      description:
        'Sets the app as initialized, allowing the user to navigate to pages other than the setup page.',
      successDescription: 'Public settings returned',
    })
    .output(PublicSettingsSchema),
  getSettingsJobs: oc
    .route({
      method: 'GET',
      path: '/settings/jobs',
      tags: ['settings'],
      summary: 'Get scheduled jobs',
      description:
        'Returns list of all scheduled jobs and details about their next execution time in a JSON array.',
      successDescription: 'Scheduled jobs returned',
    })
    .output(z.array(JobSchema)),
  postSettingsJobsJobIdRun: oc
    .route({
      method: 'POST',
      path: '/settings/jobs/{jobId}/run',
      tags: ['settings'],
      summary: 'Invoke a specific job',
      description: 'Invokes a specific job to run. Will return the new job status in JSON format.',
      successDescription: 'Invoked job returned',
    })
    .input(z.object({ jobId: z.string() }))
    .output(JobSchema),
  postSettingsJobsJobIdCancel: oc
    .route({
      method: 'POST',
      path: '/settings/jobs/{jobId}/cancel',
      tags: ['settings'],
      summary: 'Cancel a specific job',
      description: 'Cancels a specific job. Will return the new job status in JSON format.',
      successDescription: 'Canceled job returned',
    })
    .input(z.object({ jobId: z.string() }))
    .output(JobSchema),
  postSettingsJobsJobIdSchedule: oc
    .route({
      method: 'POST',
      path: '/settings/jobs/{jobId}/schedule',
      tags: ['settings'],
      summary: 'Modify job schedule',
      description:
        'Re-registers the job with the schedule specified. Will return the job in JSON format.',
      successDescription: 'Rescheduled job',
    })
    .input(
      z.object({
        jobId: z.string(),
        schedule: z
          .string()
          .meta({ examples: ['0 */5 * * * *'] })
          .exactOptional(),
      }),
    )
    .output(JobSchema),
  getSettingsCache: oc
    .route({
      method: 'GET',
      path: '/settings/cache',
      tags: ['settings'],
      summary: 'Get a list of active caches',
      description: 'Retrieves a list of all active caches and their current stats.',
      successDescription: 'Caches returned',
    })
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
    ),
  postSettingsCacheCacheIdFlush: oc
    .route({
      method: 'POST',
      path: '/settings/cache/{cacheId}/flush',
      tags: ['settings'],
      summary: 'Flush a specific cache',
      description: 'Flushes all data from the cache ID provided',
      successStatus: 204,
      successDescription: 'Flushed cache',
    })
    .input(z.object({ cacheId: z.string() })),
  getSettingsLogs: oc
    .route({
      method: 'GET',
      path: '/settings/logs',
      tags: ['settings'],
      summary: 'Returns logs',
      description: 'Returns list of all log items and details',
      successDescription: 'Server log returned',
    })
    .input(
      z.object({
        take: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [25] }),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [0] }),
          )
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
    ),
  getSettingsNotificationsEmail: oc
    .route({
      method: 'GET',
      path: '/settings/notifications/email',
      tags: ['settings'],
      summary: 'Get email notification settings',
      description: 'Returns current email notification settings in a JSON object.',
      successDescription: 'Returned email settings',
    })
    .output(NotificationEmailSettingsSchema),
  postSettingsNotificationsEmail: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/email',
      tags: ['settings'],
      summary: 'Update email notification settings',
      description: 'Updates email notification settings with provided values',
      successDescription: 'Values were sucessfully updated',
    })
    .input(NotificationEmailSettingsSchema)
    .output(NotificationEmailSettingsSchema),
  postSettingsNotificationsEmailTest: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/email/test',
      tags: ['settings'],
      summary: 'Test email settings',
      description: 'Sends a test notification to the email agent.',
      successStatus: 204,
      successDescription: 'Test notification attempted',
    })
    .input(NotificationEmailSettingsSchema),
  getSettingsNotificationsDiscord: oc
    .route({
      method: 'GET',
      path: '/settings/notifications/discord',
      tags: ['settings'],
      summary: 'Get Discord notification settings',
      description: 'Returns current Discord notification settings in a JSON object.',
      successDescription: 'Returned Discord settings',
    })
    .output(DiscordSettingsSchema),
  postSettingsNotificationsDiscord: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/discord',
      tags: ['settings'],
      summary: 'Update Discord notification settings',
      description: 'Updates Discord notification settings with the provided values.',
      successDescription: 'Values were sucessfully updated',
    })
    .input(DiscordSettingsSchema)
    .output(DiscordSettingsSchema),
  postSettingsNotificationsDiscordTest: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/discord/test',
      tags: ['settings'],
      summary: 'Test Discord settings',
      description: 'Sends a test notification to the Discord agent.',
      successStatus: 204,
      successDescription: 'Test notification attempted',
    })
    .input(DiscordSettingsSchema),
  getSettingsNotificationsLunasea: oc
    .route({
      method: 'GET',
      path: '/settings/notifications/lunasea',
      tags: ['settings'],
      summary: 'Get LunaSea notification settings',
      description: 'Returns current LunaSea notification settings in a JSON object.',
      successDescription: 'Returned LunaSea settings',
    })
    .output(LunaSeaSettingsSchema),
  postSettingsNotificationsLunasea: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/lunasea',
      tags: ['settings'],
      summary: 'Update LunaSea notification settings',
      description: 'Updates LunaSea notification settings with the provided values.',
      successDescription: 'Values were sucessfully updated',
    })
    .input(LunaSeaSettingsSchema)
    .output(LunaSeaSettingsSchema),
  postSettingsNotificationsLunaseaTest: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/lunasea/test',
      tags: ['settings'],
      summary: 'Test LunaSea settings',
      description: 'Sends a test notification to the LunaSea agent.',
      successStatus: 204,
      successDescription: 'Test notification attempted',
    })
    .input(LunaSeaSettingsSchema),
  getSettingsNotificationsPushbullet: oc
    .route({
      method: 'GET',
      path: '/settings/notifications/pushbullet',
      tags: ['settings'],
      summary: 'Get Pushbullet notification settings',
      description: 'Returns current Pushbullet notification settings in a JSON object.',
      successDescription: 'Returned Pushbullet settings',
    })
    .output(PushbulletSettingsSchema),
  postSettingsNotificationsPushbullet: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/pushbullet',
      tags: ['settings'],
      summary: 'Update Pushbullet notification settings',
      description: 'Update Pushbullet notification settings with the provided values.',
      successDescription: 'Values were sucessfully updated',
    })
    .input(PushbulletSettingsSchema)
    .output(PushbulletSettingsSchema),
  postSettingsNotificationsPushbulletTest: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/pushbullet/test',
      tags: ['settings'],
      summary: 'Test Pushbullet settings',
      description: 'Sends a test notification to the Pushbullet agent.',
      successStatus: 204,
      successDescription: 'Test notification attempted',
    })
    .input(PushbulletSettingsSchema),
  getSettingsNotificationsPushover: oc
    .route({
      method: 'GET',
      path: '/settings/notifications/pushover',
      tags: ['settings'],
      summary: 'Get Pushover notification settings',
      description: 'Returns current Pushover notification settings in a JSON object.',
      successDescription: 'Returned Pushover settings',
    })
    .output(PushoverSettingsSchema),
  postSettingsNotificationsPushover: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/pushover',
      tags: ['settings'],
      summary: 'Update Pushover notification settings',
      description: 'Update Pushover notification settings with the provided values.',
      successDescription: 'Values were sucessfully updated',
    })
    .input(PushoverSettingsSchema)
    .output(PushoverSettingsSchema),
  postSettingsNotificationsPushoverTest: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/pushover/test',
      tags: ['settings'],
      summary: 'Test Pushover settings',
      description: 'Sends a test notification to the Pushover agent.',
      successStatus: 204,
      successDescription: 'Test notification attempted',
    })
    .input(PushoverSettingsSchema),
  getSettingsNotificationsPushoverSounds: oc
    .route({
      method: 'GET',
      path: '/settings/notifications/pushover/sounds',
      tags: ['settings'],
      summary: 'Get Pushover sounds',
      description: 'Returns valid Pushover sound options in a JSON array.',
      successDescription: 'Returned Pushover settings',
    })
    .input(z.object({ token: z.string() }))
    .output(
      z.array(
        z.object({ name: z.string().exactOptional(), description: z.string().exactOptional() }),
      ),
    ),
  getSettingsNotificationsGotify: oc
    .route({
      method: 'GET',
      path: '/settings/notifications/gotify',
      tags: ['settings'],
      summary: 'Get Gotify notification settings',
      description: 'Returns current Gotify notification settings in a JSON object.',
      successDescription: 'Returned Gotify settings',
    })
    .output(GotifySettingsSchema),
  postSettingsNotificationsGotify: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/gotify',
      tags: ['settings'],
      summary: 'Update Gotify notification settings',
      description: 'Update Gotify notification settings with the provided values.',
      successDescription: 'Values were sucessfully updated',
    })
    .input(GotifySettingsSchema)
    .output(GotifySettingsSchema),
  postSettingsNotificationsGotifyTest: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/gotify/test',
      tags: ['settings'],
      summary: 'Test Gotify settings',
      description: 'Sends a test notification to the Gotify agent.',
      successStatus: 204,
      successDescription: 'Test notification attempted',
    })
    .input(GotifySettingsSchema),
  getSettingsNotificationsSlack: oc
    .route({
      method: 'GET',
      path: '/settings/notifications/slack',
      tags: ['settings'],
      summary: 'Get Slack notification settings',
      description: 'Returns current Slack notification settings in a JSON object.',
      successDescription: 'Returned slack settings',
    })
    .output(SlackSettingsSchema),
  postSettingsNotificationsSlack: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/slack',
      tags: ['settings'],
      summary: 'Update Slack notification settings',
      description: 'Updates Slack notification settings with the provided values.',
      successDescription: 'Values were sucessfully updated',
    })
    .input(SlackSettingsSchema)
    .output(SlackSettingsSchema),
  postSettingsNotificationsSlackTest: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/slack/test',
      tags: ['settings'],
      summary: 'Test Slack settings',
      description: 'Sends a test notification to the Slack agent.',
      successStatus: 204,
      successDescription: 'Test notification attempted',
    })
    .input(SlackSettingsSchema),
  getSettingsNotificationsTelegram: oc
    .route({
      method: 'GET',
      path: '/settings/notifications/telegram',
      tags: ['settings'],
      summary: 'Get Telegram notification settings',
      description: 'Returns current Telegram notification settings in a JSON object.',
      successDescription: 'Returned Telegram settings',
    })
    .output(TelegramSettingsSchema),
  postSettingsNotificationsTelegram: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/telegram',
      tags: ['settings'],
      summary: 'Update Telegram notification settings',
      description: 'Update Telegram notification settings with the provided values.',
      successDescription: 'Values were sucessfully updated',
    })
    .input(TelegramSettingsSchema)
    .output(TelegramSettingsSchema),
  postSettingsNotificationsTelegramTest: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/telegram/test',
      tags: ['settings'],
      summary: 'Test Telegram settings',
      description: 'Sends a test notification to the Telegram agent.',
      successStatus: 204,
      successDescription: 'Test notification attempted',
    })
    .input(TelegramSettingsSchema),
  getSettingsNotificationsWebpush: oc
    .route({
      method: 'GET',
      path: '/settings/notifications/webpush',
      tags: ['settings'],
      summary: 'Get Web Push notification settings',
      description: 'Returns current Web Push notification settings in a JSON object.',
      successDescription: 'Returned web push settings',
    })
    .output(WebPushSettingsSchema),
  postSettingsNotificationsWebpush: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/webpush',
      tags: ['settings'],
      summary: 'Update Web Push notification settings',
      description: 'Updates Web Push notification settings with the provided values.',
      successDescription: 'Values were sucessfully updated',
    })
    .input(WebPushSettingsSchema)
    .output(WebPushSettingsSchema),
  postSettingsNotificationsWebpushTest: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/webpush/test',
      tags: ['settings'],
      summary: 'Test Web Push settings',
      description: 'Sends a test notification to the Web Push agent.',
      successStatus: 204,
      successDescription: 'Test notification attempted',
    })
    .input(WebPushSettingsSchema),
  getSettingsNotificationsWebhook: oc
    .route({
      method: 'GET',
      path: '/settings/notifications/webhook',
      tags: ['settings'],
      summary: 'Get webhook notification settings',
      description: 'Returns current webhook notification settings in a JSON object.',
      successDescription: 'Returned webhook settings',
    })
    .output(WebhookSettingsSchema),
  postSettingsNotificationsWebhook: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/webhook',
      tags: ['settings'],
      summary: 'Update webhook notification settings',
      description: 'Updates webhook notification settings with the provided values.',
      successDescription: 'Values were sucessfully updated',
    })
    .input(WebhookSettingsSchema)
    .output(WebhookSettingsSchema),
  postSettingsNotificationsWebhookTest: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/webhook/test',
      tags: ['settings'],
      summary: 'Test webhook settings',
      description: 'Sends a test notification to the webhook agent.',
      successStatus: 204,
      successDescription: 'Test notification attempted',
    })
    .input(WebhookSettingsSchema),
  getSettingsDiscover: oc
    .route({
      method: 'GET',
      path: '/settings/discover',
      tags: ['settings'],
      summary: 'Get all discover sliders',
      description: 'Returns all discovery sliders. Built-in and custom made.',
      successDescription: 'Returned all discovery sliders',
    })
    .output(z.array(DiscoverSliderSchema)),
  postSettingsDiscover: oc
    .route({
      method: 'POST',
      path: '/settings/discover',
      tags: ['settings'],
      summary: 'Batch update all sliders.',
      description:
        'Batch update all sliders at once. Should also be used for creation. Will only update sliders provided\nand will not delete any sliders not present in the request. If a slider is missing a required field,\nit will be ignored. Requires the `ADMIN` permission.\n',
      successDescription: 'Returned all newly updated discovery sliders',
    })
    .input(z.array(DiscoverSliderSchema))
    .output(z.array(DiscoverSliderSchema)),
  putSettingsDiscoverSliderId: oc
    .route({
      method: 'PUT',
      path: '/settings/discover/{sliderId}',
      tags: ['settings'],
      summary: 'Update a single slider',
      description:
        'Updates a single slider and return the newly updated slider. Requires the `ADMIN` permission.\n',
      successDescription: 'Returns newly added discovery slider',
    })
    .input(
      z.object({
        sliderId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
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
    .output(DiscoverSliderSchema),
  deleteSettingsDiscoverSliderId: oc
    .route({
      method: 'DELETE',
      path: '/settings/discover/{sliderId}',
      tags: ['settings'],
      summary: 'Delete slider by ID',
      description:
        'Deletes the slider with the provided sliderId. Requires the `ADMIN` permission.',
      successDescription: 'Slider successfully deleted',
    })
    .input(
      z.object({
        sliderId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    )
    .output(DiscoverSliderSchema),
  postSettingsDiscoverAdd: oc
    .route({
      method: 'POST',
      path: '/settings/discover/add',
      tags: ['settings'],
      summary: 'Add a new slider',
      description:
        'Add a single slider and return the newly created slider. Requires the `ADMIN` permission.\n',
      successDescription: 'Returns newly added discovery slider',
    })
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
    .output(DiscoverSliderSchema),
  getSettingsDiscoverReset: oc.route({
    method: 'GET',
    path: '/settings/discover/reset',
    tags: ['settings'],
    summary: 'Reset all discover sliders',
    description:
      'Resets all discovery sliders to the default values. Requires the `ADMIN` permission.',
    successStatus: 204,
    successDescription: 'All sliders reset to defaults',
  }),
  getSettingsAbout: oc
    .route({
      method: 'GET',
      path: '/settings/about',
      tags: ['settings'],
      summary: 'Get server stats',
      description: 'Returns current server stats in a JSON object.',
      successDescription: 'Returned about settings',
    })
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
    ),
  getAuthMe: oc
    .route({
      method: 'GET',
      path: '/auth/me',
      tags: ['auth', 'users'],
      summary: 'Get logged-in user',
      description: 'Returns the currently logged-in user.',
      successDescription: 'Object containing the logged-in user in JSON',
    })
    .output(UserSchema),
  postAuthPlex: oc
    .route({
      method: 'POST',
      path: '/auth/plex',
      tags: ['auth'],
      summary: 'Sign in using a Plex token',
      description:
        'Takes an `authToken` (Plex token) to log the user in. Generates a session cookie for use in further requests. If the user does not exist, and there are no other users, then a user will be created with full admin privileges. If a user logs in with access to the main Plex server, they will also have an account created, but without any permissions.',
    })
    .input(z.object({ authToken: z.string() }))
    .output(UserSchema),
  postAuthLocal: oc
    .route({
      method: 'POST',
      path: '/auth/local',
      tags: ['auth'],
      summary: 'Sign in using a local account',
      description:
        'Takes an `email` and a `password` to log the user in. Generates a session cookie for use in further requests.',
    })
    .input(z.object({ email: z.string(), password: z.string() }))
    .output(UserSchema),
  postAuthLogout: oc
    .route({
      method: 'POST',
      path: '/auth/logout',
      tags: ['auth'],
      summary: 'Sign out and clear session cookie',
      description:
        'Completely clear the session cookie and associated values, effectively signing the user out.',
    })
    .output(
      z.object({
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postAuthResetPassword: oc
    .route({
      method: 'POST',
      path: '/auth/reset-password',
      tags: ['users'],
      summary: 'Send a reset password email',
      description: 'Sends a reset password email to the email if the user exists',
    })
    .input(z.object({ email: z.string() }))
    .output(
      z.object({
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postAuthResetPasswordGuid: oc
    .route({
      method: 'POST',
      path: '/auth/reset-password/{guid}',
      tags: ['users'],
      summary: 'Reset the password for a user',
      description: 'Resets the password for a user if the given guid is connected to a user',
    })
    .input(
      z.object({
        guid: z.string().meta({ examples: ['9afef5a7-ec89-4d5f-9397-261e96970b50'] }),
        password: z.string(),
      }),
    )
    .output(
      z.object({
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getUser: oc
    .route({
      method: 'GET',
      path: '/user',
      tags: ['users'],
      summary: 'Get all users',
      description: 'Returns all users in a JSON object.',
      successDescription: 'A JSON array of all users',
    })
    .input(
      z.object({
        take: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [20] }),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [0] }),
          )
          .exactOptional(),
        sort: z
          .enum(['created', 'updated', 'requests', 'displayname'])
          .default('created')
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        pageInfo: PageInfoSchema.exactOptional(),
        results: z.array(UserSchema).exactOptional(),
      }),
    ),
  postUser: oc
    .route({
      method: 'POST',
      path: '/user',
      tags: ['users'],
      summary: 'Create new user',
      description: 'Creates a new user. Requires the `MANAGE_USERS` permission.\n',
      successStatus: 201,
      successDescription: 'The created user',
    })
    .input(
      z.object({
        email: z
          .string()
          .meta({ examples: ['hey@itsme.com'] })
          .exactOptional(),
        username: z.string().exactOptional(),
        permissions: z.number().exactOptional(),
      }),
    )
    .output(UserSchema),
  putUser: oc
    .route({
      method: 'PUT',
      path: '/user',
      tags: ['users'],
      summary: 'Update batch of users',
      description:
        "Update users with given IDs with provided values in request `body.settings`. You cannot update users' Plex tokens through this request.\n\nRequires the `MANAGE_USERS` permission.\n",
      successDescription: 'Successfully updated user details',
    })
    .input(
      z.object({ ids: z.array(z.int()).exactOptional(), permissions: z.int().exactOptional() }),
    )
    .output(z.array(UserSchema)),
  postUserImportFromPlex: oc
    .route({
      method: 'POST',
      path: '/user/import-from-plex',
      tags: ['users'],
      summary: 'Import all users from Plex',
      description:
        'Fetches and imports users from the Plex server. If a list of Plex IDs is provided in the request body, only the specified users will be imported. Otherwise, all users will be imported.\n\nRequires the `MANAGE_USERS` permission.\n',
      successStatus: 201,
      successDescription: 'A list of the newly created users',
    })
    .input(z.object({ plexIds: z.array(z.string()).exactOptional() }))
    .output(z.array(UserSchema)),
  postUserRegisterPushSubscription: oc
    .route({
      method: 'POST',
      path: '/user/registerPushSubscription',
      tags: ['users'],
      summary: 'Register a web push /user/registerPushSubscription',
      description: 'Registers a web push subscription for the logged-in user',
      successStatus: 204,
      successDescription: 'Successfully registered push subscription',
    })
    .input(
      z.object({
        endpoint: z.string(),
        auth: z.string(),
        p256dh: z.string(),
        userAgent: z.string().exactOptional(),
      }),
    ),
  getUserUserIdPushSubscriptions: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/pushSubscriptions',
      tags: ['users'],
      summary: 'Get all web push notification settings for a user',
      description: 'Returns all web push notification settings for a user in a JSON object.\n',
      successDescription: 'User web push notification settings in JSON',
    })
    .input(
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    )
    .output(
      z.object({
        endpoint: z.string().exactOptional(),
        p256dh: z.string().exactOptional(),
        auth: z.string().exactOptional(),
        userAgent: z.string().exactOptional(),
      }),
    ),
  getUserUserIdPushSubscriptionEndpoint: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/pushSubscription/{endpoint}',
      tags: ['users'],
      summary: 'Get web push notification settings for a user',
      description: 'Returns web push notification settings for a user in a JSON object.\n',
      successDescription: 'User web push notification settings in JSON',
    })
    .input(
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        endpoint: z.string(),
      }),
    )
    .output(
      z.object({
        endpoint: z.string().exactOptional(),
        p256dh: z.string().exactOptional(),
        auth: z.string().exactOptional(),
        userAgent: z.string().exactOptional(),
      }),
    ),
  deleteUserUserIdPushSubscriptionEndpoint: oc
    .route({
      method: 'DELETE',
      path: '/user/{userId}/pushSubscription/{endpoint}',
      tags: ['users'],
      summary: 'Delete user push subscription by key',
      description: 'Deletes the user push subscription with the provided key.',
      successStatus: 204,
      successDescription: 'Successfully removed user push subscription',
    })
    .input(
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        endpoint: z.string(),
      }),
    ),
  getUserUserId: oc
    .route({
      method: 'GET',
      path: '/user/{userId}',
      tags: ['users'],
      summary: 'Get user by ID',
      description:
        'Retrieves user details in a JSON object. Requires the `MANAGE_USERS` permission.\n',
      successDescription: 'Users details in JSON',
    })
    .input(
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    )
    .output(UserSchema),
  putUserUserId: oc
    .route({
      method: 'PUT',
      path: '/user/{userId}',
      tags: ['users'],
      summary: 'Update a user by user ID',
      description:
        "Update a user with the provided values. You cannot update a user's Plex token through this request.\n\nRequires the `MANAGE_USERS` permission.\n",
      successDescription: 'Successfully updated user details',
    })
    .input(
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        id: z.int().meta({ examples: [1], readOnly: true }),
        email: z.string().meta({ examples: ['hey@itsme.com'], readOnly: true }),
        username: z.string().exactOptional(),
        plexToken: z.string().meta({ readOnly: true }).exactOptional(),
        plexUsername: z.string().meta({ readOnly: true }).exactOptional(),
        userType: z
          .int()
          .meta({ examples: [1], readOnly: true })
          .exactOptional(),
        permissions: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        avatar: z.string().meta({ readOnly: true }).exactOptional(),
        createdAt: z.string().meta({ examples: ['2020-09-02T05:02:23.000Z'], readOnly: true }),
        updatedAt: z.string().meta({ examples: ['2020-09-02T05:02:23.000Z'], readOnly: true }),
        requestCount: z
          .number()
          .meta({ examples: [5], readOnly: true })
          .exactOptional(),
      }),
    )
    .output(UserSchema),
  deleteUserUserId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userId}',
      tags: ['users'],
      summary: 'Delete user by ID',
      description:
        'Deletes the user with the provided userId. Requires the `MANAGE_USERS` permission.',
      successDescription: 'User successfully deleted',
    })
    .input(
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    )
    .output(UserSchema),
  getUserUserIdRequests: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/requests',
      tags: ['users'],
      summary: 'Get requests for a specific user',
      description: "Retrieves a user's requests in a JSON object.\n",
      successDescription: "User's requests returned",
    })
    .input(
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        take: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [20] }),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [0] }),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        pageInfo: PageInfoSchema.exactOptional(),
        results: z.array(MediaRequestSchema).exactOptional(),
      }),
    ),
  getUserUserIdQuota: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/quota',
      tags: ['users'],
      summary: 'Get quotas for a specific user',
      description:
        'Returns quota details for a user in a JSON object. Requires `MANAGE_USERS` permission if viewing other users.\n',
      successDescription: 'User quota details in JSON',
    })
    .input(
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    )
    .output(
      z.object({
        movie: z
          .object({
            days: z
              .number()
              .meta({ examples: [7] })
              .exactOptional(),
            limit: z
              .number()
              .meta({ examples: [10] })
              .exactOptional(),
            used: z
              .number()
              .meta({ examples: [6] })
              .exactOptional(),
            remaining: z
              .number()
              .meta({ examples: [4] })
              .exactOptional(),
            restricted: z
              .boolean()
              .meta({ examples: [false] })
              .exactOptional(),
          })
          .exactOptional(),
        tv: z
          .object({
            days: z
              .number()
              .meta({ examples: [7] })
              .exactOptional(),
            limit: z
              .number()
              .meta({ examples: [10] })
              .exactOptional(),
            used: z
              .number()
              .meta({ examples: [6] })
              .exactOptional(),
            remaining: z
              .number()
              .meta({ examples: [4] })
              .exactOptional(),
            restricted: z
              .boolean()
              .meta({ examples: [false] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  getUserUserIdWatchlist: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/watchlist',
      tags: ['users'],
      summary: 'Get the Plex watchlist for a specific user',
      description: "Retrieves a user's Plex Watchlist in a JSON object.\n",
      successDescription: 'Watchlist data returned',
    })
    .input(
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z.number().exactOptional(),
        totalPages: z.number().exactOptional(),
        totalResults: z.number().exactOptional(),
        results: z
          .array(
            z.object({
              tmdbId: z
                .number()
                .meta({ examples: [1] })
                .exactOptional(),
              ratingKey: z.string().exactOptional(),
              type: z.string().exactOptional(),
              title: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  getUserUserIdSettingsMain: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/settings/main',
      tags: ['users'],
      summary: 'Get general settings for a user',
      description:
        'Returns general settings for a specific user. Requires `MANAGE_USERS` permission if viewing other users.',
      successDescription: 'User general settings returned',
    })
    .input(
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    )
    .output(
      z.object({
        username: z
          .string()
          .meta({ examples: ['Mr User'] })
          .exactOptional(),
      }),
    ),
  postUserUserIdSettingsMain: oc
    .route({
      method: 'POST',
      path: '/user/{userId}/settings/main',
      tags: ['users'],
      summary: 'Update general settings for a user',
      description:
        'Updates and returns general settings for a specific user. Requires `MANAGE_USERS` permission if editing other users.',
      successDescription: 'Updated user general settings returned',
    })
    .input(
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        username: z.string().nullable().exactOptional(),
      }),
    )
    .output(
      z.object({
        username: z
          .string()
          .meta({ examples: ['Mr User'] })
          .exactOptional(),
      }),
    ),
  getUserUserIdSettingsPassword: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/settings/password',
      tags: ['users'],
      summary: 'Get password page informatiom',
      description:
        'Returns important data for the password page to function correctly. Requires `MANAGE_USERS` permission if viewing other users.',
      successDescription: 'User password page information returned',
    })
    .input(
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    )
    .output(
      z.object({
        hasPassword: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postUserUserIdSettingsPassword: oc
    .route({
      method: 'POST',
      path: '/user/{userId}/settings/password',
      tags: ['users'],
      summary: 'Update password for a user',
      description:
        "Updates a user's password. Requires `MANAGE_USERS` permission if editing other users.",
      successStatus: 204,
      successDescription: 'User password updated',
    })
    .input(
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        currentPassword: z.string().nullable().exactOptional(),
        newPassword: z.string(),
      }),
    ),
  getUserUserIdSettingsNotifications: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/settings/notifications',
      tags: ['users'],
      summary: 'Get notification settings for a user',
      description:
        'Returns notification settings for a specific user. Requires `MANAGE_USERS` permission if viewing other users.',
      successDescription: 'User notification settings returned',
    })
    .input(
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    )
    .output(UserSettingsNotificationsSchema),
  postUserUserIdSettingsNotifications: oc
    .route({
      method: 'POST',
      path: '/user/{userId}/settings/notifications',
      tags: ['users'],
      summary: 'Update notification settings for a user',
      description:
        'Updates and returns notification settings for a specific user. Requires `MANAGE_USERS` permission if editing other users.',
      successDescription: 'Updated user notification settings returned',
    })
    .input(
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        notificationTypes: NotificationAgentTypesSchema.exactOptional(),
        emailEnabled: z.boolean().exactOptional(),
        pgpKey: z.string().nullable().exactOptional(),
        discordEnabled: z.boolean().exactOptional(),
        discordEnabledTypes: z.number().nullable().exactOptional(),
        discordId: z.string().nullable().exactOptional(),
        pushbulletAccessToken: z.string().nullable().exactOptional(),
        pushoverApplicationToken: z.string().nullable().exactOptional(),
        pushoverUserKey: z.string().nullable().exactOptional(),
        pushoverSound: z.string().nullable().exactOptional(),
        telegramEnabled: z.boolean().exactOptional(),
        telegramBotUsername: z.string().nullable().exactOptional(),
        telegramChatId: z.string().nullable().exactOptional(),
        telegramSendSilently: z.boolean().nullable().exactOptional(),
      }),
    )
    .output(UserSettingsNotificationsSchema),
  getUserUserIdSettingsPermissions: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/settings/permissions',
      tags: ['users'],
      summary: 'Get permission settings for a user',
      description:
        'Returns permission settings for a specific user. Requires `MANAGE_USERS` permission if viewing other users.',
      successDescription: 'User permission settings returned',
    })
    .input(
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    )
    .output(
      z.object({
        permissions: z
          .number()
          .meta({ examples: [2] })
          .exactOptional(),
      }),
    ),
  postUserUserIdSettingsPermissions: oc
    .route({
      method: 'POST',
      path: '/user/{userId}/settings/permissions',
      tags: ['users'],
      summary: 'Update permission settings for a user',
      description:
        'Updates and returns permission settings for a specific user. Requires `MANAGE_USERS` permission if editing other users.',
      successDescription: 'Updated user general settings returned',
    })
    .input(
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        permissions: z.number(),
      }),
    )
    .output(
      z.object({
        permissions: z
          .number()
          .meta({ examples: [2] })
          .exactOptional(),
      }),
    ),
  getUserUserIdWatchData: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/watch_data',
      tags: ['users'],
      summary: 'Get watch data',
      description:
        'Returns play count, play duration, and recently watched media.\n\nRequires the `ADMIN` permission to fetch results for other users.\n',
      successDescription: 'Users',
    })
    .input(
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    )
    .output(
      z.object({
        recentlyWatched: z.array(MediaInfoSchema).exactOptional(),
        playCount: z.number().exactOptional(),
      }),
    ),
  getSearch: oc
    .route({
      method: 'GET',
      path: '/search',
      tags: ['search'],
      summary: 'Search for movies, TV shows, or people',
      description: 'Returns a list of movies, TV shows, or people a JSON object.',
      successDescription: 'Results',
    })
    .input(
      z.object({
        query: z.string().meta({ examples: ['Mulan'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        results: z
          .array(z.union([MovieResultSchema, TvResultSchema, PersonResultSchema]))
          .exactOptional(),
      }),
    ),
  getSearchKeyword: oc
    .route({
      method: 'GET',
      path: '/search/keyword',
      tags: ['search'],
      summary: 'Search for keywords',
      description: 'Returns a list of TMDB keywords matching the search query',
      successDescription: 'Results',
    })
    .input(
      z.object({
        query: z.string().meta({ examples: ['christmas'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        results: z.array(KeywordSchema).exactOptional(),
      }),
    ),
  getSearchCompany: oc
    .route({
      method: 'GET',
      path: '/search/company',
      tags: ['search'],
      summary: 'Search for companies',
      description:
        'Returns a list of TMDB companies matching the search query. (Will not return origin country)',
      successDescription: 'Results',
    })
    .input(
      z.object({
        query: z.string().meta({ examples: ['Disney'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        results: z.array(CompanySchema).exactOptional(),
      }),
    ),
  getDiscoverMovies: oc
    .route({
      method: 'GET',
      path: '/discover/movies',
      tags: ['search'],
      summary: 'Discover movies',
      description: 'Returns a list of movies in a JSON object.',
      successDescription: 'Results',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
        genre: z
          .string()
          .meta({ examples: [18] })
          .exactOptional(),
        studio: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        keywords: z
          .string()
          .meta({ examples: ['1,2'] })
          .exactOptional(),
        sortBy: z
          .string()
          .meta({ examples: ['popularity.desc'] })
          .exactOptional(),
        primaryReleaseDateGte: z
          .string()
          .meta({ examples: ['2022-01-01'] })
          .exactOptional(),
        primaryReleaseDateLte: z
          .string()
          .meta({ examples: ['2023-01-01'] })
          .exactOptional(),
        withRuntimeGte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [60] })
          .exactOptional(),
        withRuntimeLte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [120] })
          .exactOptional(),
        voteAverageGte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [7] })
          .exactOptional(),
        voteAverageLte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        voteCountGte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [7] })
          .exactOptional(),
        voteCountLte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        watchRegion: z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        watchProviders: z
          .string()
          .meta({ examples: ['8|9'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        results: z.array(MovieResultSchema).exactOptional(),
      }),
    ),
  getDiscoverMoviesGenreGenreId: oc
    .route({
      method: 'GET',
      path: '/discover/movies/genre/{genreId}',
      tags: ['search'],
      summary: 'Discover movies by genre',
      description: 'Returns a list of movies based on the provided genre ID in a JSON object.',
      successDescription: 'Results',
    })
    .input(
      z.object({
        genreId: z.string().meta({ examples: ['1'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        genre: GenreSchema.exactOptional(),
        results: z.array(MovieResultSchema).exactOptional(),
      }),
    ),
  getDiscoverMoviesLanguageLanguage: oc
    .route({
      method: 'GET',
      path: '/discover/movies/language/{language}',
      tags: ['search'],
      summary: 'Discover movies by original language',
      description:
        'Returns a list of movies based on the provided ISO 639-1 language code in a JSON object.',
      successDescription: 'Results',
    })
    .input(
      z.object({
        language: z.string().meta({ examples: ['en'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        language: SpokenLanguageSchema.exactOptional(),
        results: z.array(MovieResultSchema).exactOptional(),
      }),
    ),
  getDiscoverMoviesStudioStudioId: oc
    .route({
      method: 'GET',
      path: '/discover/movies/studio/{studioId}',
      tags: ['search'],
      summary: 'Discover movies by studio',
      description: 'Returns a list of movies based on the provided studio ID in a JSON object.',
      successDescription: 'Results',
    })
    .input(
      z.object({
        studioId: z.string().meta({ examples: ['1'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        studio: ProductionCompanySchema.exactOptional(),
        results: z.array(MovieResultSchema).exactOptional(),
      }),
    ),
  getDiscoverMoviesUpcoming: oc
    .route({
      method: 'GET',
      path: '/discover/movies/upcoming',
      tags: ['search'],
      summary: 'Upcoming movies',
      description: 'Returns a list of movies in a JSON object.',
      successDescription: 'Results',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        results: z.array(MovieResultSchema).exactOptional(),
      }),
    ),
  getDiscoverTv: oc
    .route({
      method: 'GET',
      path: '/discover/tv',
      tags: ['search'],
      summary: 'Discover TV shows',
      description: 'Returns a list of TV shows in a JSON object.',
      successDescription: 'Results',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
        genre: z
          .string()
          .meta({ examples: [18] })
          .exactOptional(),
        network: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        keywords: z
          .string()
          .meta({ examples: ['1,2'] })
          .exactOptional(),
        sortBy: z
          .string()
          .meta({ examples: ['popularity.desc'] })
          .exactOptional(),
        firstAirDateGte: z
          .string()
          .meta({ examples: ['2022-01-01'] })
          .exactOptional(),
        firstAirDateLte: z
          .string()
          .meta({ examples: ['2023-01-01'] })
          .exactOptional(),
        withRuntimeGte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [60] })
          .exactOptional(),
        withRuntimeLte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [120] })
          .exactOptional(),
        voteAverageGte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [7] })
          .exactOptional(),
        voteAverageLte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        voteCountGte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [7] })
          .exactOptional(),
        voteCountLte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        watchRegion: z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        watchProviders: z
          .string()
          .meta({ examples: ['8|9'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        results: z.array(TvResultSchema).exactOptional(),
      }),
    ),
  getDiscoverTvLanguageLanguage: oc
    .route({
      method: 'GET',
      path: '/discover/tv/language/{language}',
      tags: ['search'],
      summary: 'Discover TV shows by original language',
      description:
        'Returns a list of TV shows based on the provided ISO 639-1 language code in a JSON object.',
      successDescription: 'Results',
    })
    .input(
      z.object({
        language: z.string().meta({ examples: ['en'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        language: SpokenLanguageSchema.exactOptional(),
        results: z.array(TvResultSchema).exactOptional(),
      }),
    ),
  getDiscoverTvGenreGenreId: oc
    .route({
      method: 'GET',
      path: '/discover/tv/genre/{genreId}',
      tags: ['search'],
      summary: 'Discover TV shows by genre',
      description: 'Returns a list of TV shows based on the provided genre ID in a JSON object.',
      successDescription: 'Results',
    })
    .input(
      z.object({
        genreId: z.string().meta({ examples: ['1'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        genre: GenreSchema.exactOptional(),
        results: z.array(TvResultSchema).exactOptional(),
      }),
    ),
  getDiscoverTvNetworkNetworkId: oc
    .route({
      method: 'GET',
      path: '/discover/tv/network/{networkId}',
      tags: ['search'],
      summary: 'Discover TV shows by network',
      description: 'Returns a list of TV shows based on the provided network ID in a JSON object.',
      successDescription: 'Results',
    })
    .input(
      z.object({
        networkId: z.string().meta({ examples: ['1'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        network: NetworkSchema.exactOptional(),
        results: z.array(TvResultSchema).exactOptional(),
      }),
    ),
  getDiscoverTvUpcoming: oc
    .route({
      method: 'GET',
      path: '/discover/tv/upcoming',
      tags: ['search'],
      summary: 'Discover Upcoming TV shows',
      description: 'Returns a list of upcoming TV shows in a JSON object.',
      successDescription: 'Results',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        results: z.array(TvResultSchema).exactOptional(),
      }),
    ),
  getDiscoverTrending: oc
    .route({
      method: 'GET',
      path: '/discover/trending',
      tags: ['search'],
      summary: 'Trending movies and TV',
      description: 'Returns a list of movies and TV shows in a JSON object.',
      successDescription: 'Results',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        results: z
          .array(z.union([MovieResultSchema, TvResultSchema, PersonResultSchema]))
          .exactOptional(),
      }),
    ),
  getDiscoverKeywordKeywordIdMovies: oc
    .route({
      method: 'GET',
      path: '/discover/keyword/{keywordId}/movies',
      tags: ['search'],
      summary: 'Get movies from keyword',
      description: 'Returns list of movies based on the provided keyword ID a JSON object.',
      successDescription: 'List of movies',
    })
    .input(
      z.object({
        keywordId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [207317] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        results: z.array(MovieResultSchema).exactOptional(),
      }),
    ),
  getDiscoverGenresliderMovie: oc
    .route({
      method: 'GET',
      path: '/discover/genreslider/movie',
      tags: ['search'],
      summary: 'Get genre slider data for movies',
      description: 'Returns a list of genres with backdrops attached',
      successDescription: 'Genre slider data returned',
    })
    .input(
      z.object({
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z
            .number()
            .meta({ examples: [1] })
            .exactOptional(),
          backdrops: z.array(z.string()).exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Genre Name'] })
            .exactOptional(),
        }),
      ),
    ),
  getDiscoverGenresliderTv: oc
    .route({
      method: 'GET',
      path: '/discover/genreslider/tv',
      tags: ['search'],
      summary: 'Get genre slider data for TV series',
      description: 'Returns a list of genres with backdrops attached',
      successDescription: 'Genre slider data returned',
    })
    .input(
      z.object({
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z
            .number()
            .meta({ examples: [1] })
            .exactOptional(),
          backdrops: z.array(z.string()).exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Genre Name'] })
            .exactOptional(),
        }),
      ),
    ),
  getDiscoverWatchlist: oc
    .route({
      method: 'GET',
      path: '/discover/watchlist',
      tags: ['search'],
      summary: 'Get the Plex watchlist.',
      successDescription: 'Watchlist data returned',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z.number().exactOptional(),
        totalPages: z.number().exactOptional(),
        totalResults: z.number().exactOptional(),
        results: z
          .array(
            z.object({
              tmdbId: z
                .number()
                .meta({ examples: [1] })
                .exactOptional(),
              ratingKey: z.string().exactOptional(),
              type: z.string().exactOptional(),
              title: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  getRequest: oc
    .route({
      method: 'GET',
      path: '/request',
      tags: ['request'],
      summary: 'Get all requests',
      description:
        "Returns all requests if the user has the `ADMIN` or `MANAGE_REQUESTS` permissions. Otherwise, only the logged-in user's requests are returned.\n\nIf the `requestedBy` parameter is specified, only requests from that particular user ID will be returned.\n",
      successDescription: 'Requests returned',
    })
    .input(
      z.object({
        take: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [20] }),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [0] }),
          )
          .exactOptional(),
        filter: z
          .enum([
            'all',
            'approved',
            'available',
            'pending',
            'processing',
            'unavailable',
            'failed',
            'deleted',
            'completed',
          ])
          .nullable()
          .exactOptional(),
        sort: z.enum(['added', 'modified']).default('added').exactOptional(),
        requestedBy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [1] }),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        pageInfo: PageInfoSchema.exactOptional(),
        results: z.array(MediaRequestSchema).exactOptional(),
      }),
    ),
  postRequest: oc
    .route({
      method: 'POST',
      path: '/request',
      tags: ['request'],
      summary: 'Create new request',
      description:
        'Creates a new request with the provided media ID and type. The `REQUEST` permission is required.\n\nIf the user has the `ADMIN` or `AUTO_APPROVE` permissions, their request will be auomatically approved.\n',
      successStatus: 201,
      successDescription: 'Succesfully created the request',
    })
    .input(
      z.object({
        mediaType: z.enum(['movie', 'tv']).meta({ examples: ['movie'] }),
        mediaId: z.number().meta({ examples: [123] }),
        tvdbId: z
          .number()
          .meta({ examples: [123] })
          .exactOptional(),
        seasons: z.xor([z.array(z.number().min(0)), z.literal('all')]).exactOptional(),
        is4k: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        serverId: z.number().exactOptional(),
        profileId: z.number().exactOptional(),
        rootFolder: z.string().exactOptional(),
        languageProfileId: z.number().exactOptional(),
        userId: z.number().nullable().exactOptional(),
      }),
    )
    .output(MediaRequestSchema),
  getRequestCount: oc
    .route({
      method: 'GET',
      path: '/request/count',
      tags: ['request'],
      summary: 'Gets request counts',
      description: 'Returns the number of pending and approved requests.\n',
      successDescription: 'Request counts returned',
    })
    .output(
      z.object({
        total: z.number().exactOptional(),
        movie: z.number().exactOptional(),
        tv: z.number().exactOptional(),
        pending: z.number().exactOptional(),
        approved: z.number().exactOptional(),
        declined: z.number().exactOptional(),
        processing: z.number().exactOptional(),
        available: z.number().exactOptional(),
      }),
    ),
  getRequestRequestId: oc
    .route({
      method: 'GET',
      path: '/request/{requestId}',
      tags: ['request'],
      summary: 'Get MediaRequest',
      description: 'Returns a specific MediaRequest in a JSON object.',
      successDescription: 'Succesfully returns request',
    })
    .input(z.object({ requestId: z.string() }))
    .output(MediaRequestSchema),
  putRequestRequestId: oc
    .route({
      method: 'PUT',
      path: '/request/{requestId}',
      tags: ['request'],
      summary: 'Update MediaRequest',
      description:
        'Updates a specific media request and returns the request in a JSON object. Requires the `MANAGE_REQUESTS` permission.',
      successDescription: 'Succesfully updated request',
    })
    .input(
      z.object({
        requestId: z.string(),
        mediaType: z.enum(['movie', 'tv']),
        seasons: z.array(z.number().min(0)).exactOptional(),
        is4k: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        serverId: z.number().exactOptional(),
        profileId: z.number().exactOptional(),
        rootFolder: z.string().exactOptional(),
        languageProfileId: z.number().exactOptional(),
        userId: z.number().nullable().exactOptional(),
      }),
    )
    .output(MediaRequestSchema),
  deleteRequestRequestId: oc
    .route({
      method: 'DELETE',
      path: '/request/{requestId}',
      tags: ['request'],
      summary: 'Delete request',
      description:
        'Removes a request. If the user has the `MANAGE_REQUESTS` permission, any request can be removed. Otherwise, only pending requests can be removed.',
      successStatus: 204,
      successDescription: 'Succesfully removed request',
    })
    .input(z.object({ requestId: z.string() })),
  postRequestRequestIdRetry: oc
    .route({
      method: 'POST',
      path: '/request/{requestId}/retry',
      tags: ['request'],
      summary: 'Retry failed request',
      description:
        'Retries a request by resending requests to Sonarr or Radarr.\n\nRequires the `MANAGE_REQUESTS` permission or `ADMIN`.\n',
      successDescription: 'Retry triggered',
    })
    .input(z.object({ requestId: z.string().meta({ examples: ['1'] }) }))
    .output(MediaRequestSchema),
  postRequestRequestIdStatus: oc
    .route({
      method: 'POST',
      path: '/request/{requestId}/{status}',
      tags: ['request'],
      summary: "Update a request's status",
      description:
        "Updates a request's status to approved or declined. Also returns the request in a JSON object.\n\nRequires the `MANAGE_REQUESTS` permission or `ADMIN`.\n",
      successDescription: 'Request status changed',
    })
    .input(
      z.object({
        requestId: z.string().meta({ examples: ['1'] }),
        status: z.enum(['approve', 'decline']),
      }),
    )
    .output(MediaRequestSchema),
  getMovieMovieId: oc
    .route({
      method: 'GET',
      path: '/movie/{movieId}',
      tags: ['movies'],
      summary: 'Get movie details',
      description: 'Returns full movie details in a JSON object.',
      successDescription: 'Movie details',
    })
    .input(
      z.object({
        movieId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [337401] }),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(MovieDetailsSchema),
  getMovieMovieIdRecommendations: oc
    .route({
      method: 'GET',
      path: '/movie/{movieId}/recommendations',
      tags: ['movies'],
      summary: 'Get recommended movies',
      description:
        'Returns list of recommended movies based on provided movie ID in a JSON object.',
      successDescription: 'List of movies',
    })
    .input(
      z.object({
        movieId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [337401] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        results: z.array(MovieResultSchema).exactOptional(),
      }),
    ),
  getMovieMovieIdSimilar: oc
    .route({
      method: 'GET',
      path: '/movie/{movieId}/similar',
      tags: ['movies'],
      summary: 'Get similar movies',
      description: 'Returns list of similar movies based on the provided movieId in a JSON object.',
      successDescription: 'List of movies',
    })
    .input(
      z.object({
        movieId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [337401] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        results: z.array(MovieResultSchema).exactOptional(),
      }),
    ),
  getMovieMovieIdRatings: oc
    .route({
      method: 'GET',
      path: '/movie/{movieId}/ratings',
      tags: ['movies'],
      summary: 'Get movie ratings',
      description: 'Returns ratings based on the provided movieId in a JSON object.',
      successDescription: 'Ratings returned',
    })
    .input(
      z.object({
        movieId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [337401] }),
      }),
    )
    .output(
      z.object({
        title: z
          .string()
          .meta({ examples: ['Mulan'] })
          .exactOptional(),
        year: z
          .number()
          .meta({ examples: [2020] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] })
          .exactOptional(),
        criticsScore: z
          .number()
          .meta({ examples: [85] })
          .exactOptional(),
        criticsRating: z.enum(['Rotten', 'Fresh', 'Certified Fresh']).exactOptional(),
        audienceScore: z
          .number()
          .meta({ examples: [65] })
          .exactOptional(),
        audienceRating: z.enum(['Spilled', 'Upright']).exactOptional(),
      }),
    ),
  getMovieMovieIdRatingscombined: oc
    .route({
      method: 'GET',
      path: '/movie/{movieId}/ratingscombined',
      tags: ['movies'],
      summary: 'Get RT and IMDB movie ratings combined',
      description:
        'Returns ratings from RottenTomatoes and IMDB based on the provided movieId in a JSON object.',
      successDescription: 'Ratings returned',
    })
    .input(
      z.object({
        movieId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [337401] }),
      }),
    )
    .output(
      z.object({
        rt: z
          .object({
            title: z
              .string()
              .meta({ examples: ['Mulan'] })
              .exactOptional(),
            year: z
              .number()
              .meta({ examples: [2020] })
              .exactOptional(),
            url: z
              .string()
              .meta({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] })
              .exactOptional(),
            criticsScore: z
              .number()
              .meta({ examples: [85] })
              .exactOptional(),
            criticsRating: z.enum(['Rotten', 'Fresh', 'Certified Fresh']).exactOptional(),
            audienceScore: z
              .number()
              .meta({ examples: [65] })
              .exactOptional(),
            audienceRating: z.enum(['Spilled', 'Upright']).exactOptional(),
          })
          .exactOptional(),
        imdb: z
          .object({
            title: z
              .string()
              .meta({ examples: ['I am Legend'] })
              .exactOptional(),
            url: z
              .string()
              .meta({ examples: ['https://www.imdb.com/title/tt0480249'] })
              .exactOptional(),
            criticsScore: z
              .number()
              .meta({ examples: [6.5] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  getTvTvId: oc
    .route({
      method: 'GET',
      path: '/tv/{tvId}',
      tags: ['tv'],
      summary: 'Get TV details',
      description: 'Returns full TV details in a JSON object.',
      successDescription: 'TV details',
    })
    .input(
      z.object({
        tvId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [76479] }),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(TvDetailsSchema),
  getTvTvIdSeasonSeasonId: oc
    .route({
      method: 'GET',
      path: '/tv/{tvId}/season/{seasonId}',
      tags: ['tv'],
      summary: 'Get season details and episode list',
      description: 'Returns season details with a list of episodes in a JSON object.',
      successDescription: 'TV details',
    })
    .input(
      z.object({
        tvId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [76479] }),
        seasonId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] }),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(SeasonSchema),
  getTvTvIdRecommendations: oc
    .route({
      method: 'GET',
      path: '/tv/{tvId}/recommendations',
      tags: ['tv'],
      summary: 'Get recommended TV series',
      description:
        'Returns list of recommended TV series based on the provided tvId in a JSON object.',
      successDescription: 'List of TV series',
    })
    .input(
      z.object({
        tvId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [76479] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        results: z.array(TvResultSchema).exactOptional(),
      }),
    ),
  getTvTvIdSimilar: oc
    .route({
      method: 'GET',
      path: '/tv/{tvId}/similar',
      tags: ['tv'],
      summary: 'Get similar TV series',
      description: 'Returns list of similar TV series based on the provided tvId in a JSON object.',
      successDescription: 'List of TV series',
    })
    .input(
      z.object({
        tvId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [76479] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        results: z.array(TvResultSchema).exactOptional(),
      }),
    ),
  getTvTvIdRatings: oc
    .route({
      method: 'GET',
      path: '/tv/{tvId}/ratings',
      tags: ['tv'],
      summary: 'Get TV ratings',
      description: 'Returns ratings based on provided tvId in a JSON object.',
      successDescription: 'Ratings returned',
    })
    .input(
      z.object({
        tvId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [76479] }),
      }),
    )
    .output(
      z.object({
        title: z
          .string()
          .meta({ examples: ['The Boys'] })
          .exactOptional(),
        year: z
          .number()
          .meta({ examples: [2019] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] })
          .exactOptional(),
        criticsScore: z
          .number()
          .meta({ examples: [85] })
          .exactOptional(),
        criticsRating: z.enum(['Rotten', 'Fresh']).exactOptional(),
      }),
    ),
  getPersonPersonId: oc
    .route({
      method: 'GET',
      path: '/person/{personId}',
      tags: ['person'],
      summary: 'Get person details',
      description: 'Returns person details based on provided personId in a JSON object.',
      successDescription: 'Returned person',
    })
    .input(
      z.object({
        personId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [287] }),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(PersonDetailsSchema),
  getPersonPersonIdCombinedCredits: oc
    .route({
      method: 'GET',
      path: '/person/{personId}/combined_credits',
      tags: ['person'],
      summary: 'Get combined credits',
      description:
        "Returns the person's combined credits based on the provided personId in a JSON object.",
      successDescription: 'Returned combined credits',
    })
    .input(
      z.object({
        personId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [287] }),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        cast: z.array(CreditCastSchema).exactOptional(),
        crew: z.array(CreditCrewSchema).exactOptional(),
        id: z.number().exactOptional(),
      }),
    ),
  getMedia: oc
    .route({
      method: 'GET',
      path: '/media',
      tags: ['media'],
      summary: 'Get media',
      description: 'Returns all media (can be filtered and limited) in a JSON object.',
      successDescription: 'Returned media',
    })
    .input(
      z.object({
        take: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [20] }),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [0] }),
          )
          .exactOptional(),
        filter: z
          .enum(['all', 'available', 'partial', 'allavailable', 'processing', 'pending', 'deleted'])
          .nullable()
          .exactOptional(),
        sort: z.enum(['added', 'modified', 'mediaAdded']).default('added').exactOptional(),
      }),
    )
    .output(
      z.object({
        pageInfo: PageInfoSchema.exactOptional(),
        results: z.array(MediaInfoSchema).exactOptional(),
      }),
    ),
  deleteMediaMediaId: oc
    .route({
      method: 'DELETE',
      path: '/media/{mediaId}',
      tags: ['media'],
      summary: 'Delete media item',
      description:
        'Removes a media item. The `MANAGE_REQUESTS` permission is required to perform this action.',
      successStatus: 204,
      successDescription: 'Succesfully removed media item',
    })
    .input(z.object({ mediaId: z.string() })),
  postMediaMediaIdStatus: oc
    .route({
      method: 'POST',
      path: '/media/{mediaId}/{status}',
      tags: ['media'],
      summary: 'Update media status',
      description: "Updates a media item's status and returns the media in JSON format",
      successDescription: 'Returned media',
    })
    .input(
      z.object({
        mediaId: z.string(),
        status: z.enum(['available', 'partial', 'processing', 'pending', 'unknown', 'deleted']),
        is4k: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(MediaInfoSchema),
  getMediaMediaIdWatchData: oc
    .route({
      method: 'GET',
      path: '/media/{mediaId}/watch_data',
      tags: ['media'],
      summary: 'Get watch data',
      description:
        'Returns play count, play duration, and users who have watched the media.\n\nRequires the `ADMIN` permission.\n',
      successDescription: 'Users',
    })
    .input(z.object({ mediaId: z.string() }))
    .output(
      z.object({
        data: z
          .object({
            playCount7Days: z.number().exactOptional(),
            playCount30Days: z.number().exactOptional(),
            playCount: z.number().exactOptional(),
            users: z.array(UserSchema).exactOptional(),
          })
          .exactOptional(),
        data4k: z
          .object({
            playCount7Days: z.number().exactOptional(),
            playCount30Days: z.number().exactOptional(),
            playCount: z.number().exactOptional(),
            users: z.array(UserSchema).exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  getCollectionCollectionId: oc
    .route({
      method: 'GET',
      path: '/collection/{collectionId}',
      tags: ['collection'],
      summary: 'Get collection details',
      description: 'Returns full collection details in a JSON object.',
      successDescription: 'Collection details',
    })
    .input(
      z.object({
        collectionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [537982] }),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(CollectionSchema),
  getServiceRadarr: oc
    .route({
      method: 'GET',
      path: '/service/radarr',
      tags: ['service'],
      summary: 'Get non-sensitive Radarr server list',
      description: 'Returns a list of Radarr server IDs and names in a JSON object.',
      successDescription: 'Request successful',
    })
    .output(z.array(RadarrSettingsSchema)),
  getServiceRadarrRadarrId: oc
    .route({
      method: 'GET',
      path: '/service/radarr/{radarrId}',
      tags: ['service'],
      summary: 'Get Radarr server quality profiles and root folders',
      description:
        "Returns a Radarr server's quality profile and root folder details in a JSON object.",
      successDescription: 'Request successful',
    })
    .input(
      z.object({
        radarrId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [0] }),
      }),
    )
    .output(
      z.object({
        server: RadarrSettingsSchema.exactOptional(),
        profiles: ServiceProfileSchema.exactOptional(),
      }),
    ),
  getServiceSonarr: oc
    .route({
      method: 'GET',
      path: '/service/sonarr',
      tags: ['service'],
      summary: 'Get non-sensitive Sonarr server list',
      description: 'Returns a list of Sonarr server IDs and names in a JSON object.',
      successDescription: 'Request successful',
    })
    .output(z.array(SonarrSettingsSchema)),
  getServiceSonarrSonarrId: oc
    .route({
      method: 'GET',
      path: '/service/sonarr/{sonarrId}',
      tags: ['service'],
      summary: 'Get Sonarr server quality profiles and root folders',
      description:
        "Returns a Sonarr server's quality profile and root folder details in a JSON object.",
      successDescription: 'Request successful',
    })
    .input(
      z.object({
        sonarrId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [0] }),
      }),
    )
    .output(
      z.object({
        server: SonarrSettingsSchema.exactOptional(),
        profiles: ServiceProfileSchema.exactOptional(),
      }),
    ),
  getServiceSonarrLookupTmdbId: oc
    .route({
      method: 'GET',
      path: '/service/sonarr/lookup/{tmdbId}',
      tags: ['service'],
      summary: 'Get series from Sonarr',
      description: 'Returns a list of series returned by searching for the name in Sonarr.',
      successDescription: 'Request successful',
    })
    .input(
      z.object({
        tmdbId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [0] }),
      }),
    )
    .output(z.array(SonarrSeriesSchema)),
  getRegions: oc
    .route({
      method: 'GET',
      path: '/regions',
      tags: ['tmdb'],
      summary: 'Regions supported by TMDB',
      description: 'Returns a list of regions in a JSON object.',
      successDescription: 'Results',
    })
    .output(
      z.array(
        z.object({
          iso_3166_1: z
            .string()
            .meta({ examples: ['US'] })
            .exactOptional(),
          english_name: z
            .string()
            .meta({ examples: ['United States of America'] })
            .exactOptional(),
        }),
      ),
    ),
  getLanguages: oc
    .route({
      method: 'GET',
      path: '/languages',
      tags: ['tmdb'],
      summary: 'Languages supported by TMDB',
      description: 'Returns a list of languages in a JSON object.',
      successDescription: 'Results',
    })
    .output(
      z.array(
        z.object({
          iso_639_1: z
            .string()
            .meta({ examples: ['en'] })
            .exactOptional(),
          english_name: z
            .string()
            .meta({ examples: ['English'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['English'] })
            .exactOptional(),
        }),
      ),
    ),
  getStudioStudioId: oc
    .route({
      method: 'GET',
      path: '/studio/{studioId}',
      tags: ['tmdb'],
      summary: 'Get movie studio details',
      description: 'Returns movie studio details in a JSON object.',
      successDescription: 'Movie studio details',
    })
    .input(
      z.object({
        studioId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [2] }),
      }),
    )
    .output(ProductionCompanySchema),
  getNetworkNetworkId: oc
    .route({
      method: 'GET',
      path: '/network/{networkId}',
      tags: ['tmdb'],
      summary: 'Get TV network details',
      description: 'Returns TV network details in a JSON object.',
      successDescription: 'TV network details',
    })
    .input(
      z.object({
        networkId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] }),
      }),
    )
    .output(ProductionCompanySchema),
  getGenresMovie: oc
    .route({
      method: 'GET',
      path: '/genres/movie',
      tags: ['tmdb'],
      summary: 'Get list of official TMDB movie genres',
      description: 'Returns a list of genres in a JSON array.',
      successDescription: 'Results',
    })
    .input(
      z.object({
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z
            .number()
            .meta({ examples: [10751] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Family'] })
            .exactOptional(),
        }),
      ),
    ),
  getGenresTv: oc
    .route({
      method: 'GET',
      path: '/genres/tv',
      tags: ['tmdb'],
      summary: 'Get list of official TMDB movie genres',
      description: 'Returns a list of genres in a JSON array.',
      successDescription: 'Results',
    })
    .input(
      z.object({
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z
            .number()
            .meta({ examples: [18] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Drama'] })
            .exactOptional(),
        }),
      ),
    ),
  getBackdrops: oc
    .route({
      method: 'GET',
      path: '/backdrops',
      tags: ['tmdb'],
      summary: 'Get backdrops of trending items',
      description: 'Returns a list of backdrop image paths in a JSON array.',
      successDescription: 'Results',
    })
    .output(z.array(z.string())),
  getIssue: oc
    .route({
      method: 'GET',
      path: '/issue',
      tags: ['issue'],
      summary: 'Get all issues',
      description: 'Returns a list of issues in JSON format.\n',
      successDescription: 'Issues returned',
    })
    .input(
      z.object({
        take: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [20] }),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [0] }),
          )
          .exactOptional(),
        sort: z.enum(['added', 'modified']).default('added').exactOptional(),
        filter: z.enum(['all', 'open', 'resolved']).default('open').exactOptional(),
        requestedBy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [1] }),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        pageInfo: PageInfoSchema.exactOptional(),
        results: z.array(IssueSchema).exactOptional(),
      }),
    ),
  postIssue: oc
    .route({
      method: 'POST',
      path: '/issue',
      tags: ['issue'],
      summary: 'Create new issue',
      description: 'Creates a new issue\n',
      successStatus: 201,
      successDescription: 'Succesfully created the issue',
    })
    .input(
      z.object({
        issueType: z.number().exactOptional(),
        message: z.string().exactOptional(),
        mediaId: z.number().exactOptional(),
      }),
    )
    .output(IssueSchema),
  getIssueCount: oc
    .route({
      method: 'GET',
      path: '/issue/count',
      tags: ['issue'],
      summary: 'Gets issue counts',
      description:
        'Returns the number of open and closed issues, as well as the number of issues of each type.\n',
      successDescription: 'Issue counts returned',
    })
    .output(
      z.object({
        total: z.number().exactOptional(),
        video: z.number().exactOptional(),
        audio: z.number().exactOptional(),
        subtitles: z.number().exactOptional(),
        others: z.number().exactOptional(),
        open: z.number().exactOptional(),
        closed: z.number().exactOptional(),
      }),
    ),
  getIssueIssueId: oc
    .route({
      method: 'GET',
      path: '/issue/{issueId}',
      tags: ['issue'],
      summary: 'Get issue',
      description: 'Returns a single issue in JSON format.\n',
      successDescription: 'Issues returned',
    })
    .input(
      z.object({
        issueId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] }),
      }),
    )
    .output(IssueSchema),
  deleteIssueIssueId: oc
    .route({
      method: 'DELETE',
      path: '/issue/{issueId}',
      tags: ['issue'],
      summary: 'Delete issue',
      description:
        'Removes an issue. If the user has the `MANAGE_ISSUES` permission, any issue can be removed. Otherwise, only a users own issues can be removed.',
      successStatus: 204,
      successDescription: 'Succesfully removed issue',
    })
    .input(z.object({ issueId: z.string() })),
  postIssueIssueIdComment: oc
    .route({
      method: 'POST',
      path: '/issue/{issueId}/comment',
      tags: ['issue'],
      summary: 'Create a comment',
      description: 'Creates a comment and returns associated issue in JSON format.\n',
      successDescription: 'Issue returned with new comment',
    })
    .input(
      z.object({
        issueId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] }),
        message: z.string(),
      }),
    )
    .output(IssueSchema),
  getIssueCommentCommentId: oc
    .route({
      method: 'GET',
      path: '/issueComment/{commentId}',
      tags: ['issue'],
      summary: 'Get issue comment',
      description: 'Returns a single issue comment in JSON format.\n',
      successDescription: 'Comment returned',
    })
    .input(z.object({ commentId: z.string().meta({ examples: [1] }) }))
    .output(IssueCommentSchema),
  putIssueCommentCommentId: oc
    .route({
      method: 'PUT',
      path: '/issueComment/{commentId}',
      tags: ['issue'],
      summary: 'Update issue comment',
      description: 'Updates and returns a single issue comment in JSON format.\n',
      successDescription: 'Comment updated',
    })
    .input(
      z.object({
        commentId: z.string().meta({ examples: [1] }),
        message: z.string().exactOptional(),
      }),
    )
    .output(IssueCommentSchema),
  deleteIssueCommentCommentId: oc
    .route({
      method: 'DELETE',
      path: '/issueComment/{commentId}',
      tags: ['issue'],
      summary: 'Delete issue comment',
      description:
        'Deletes an issue comment. Only users with `MANAGE_ISSUES` or the user who created the comment can perform this action.\n',
      successStatus: 204,
      successDescription: 'Succesfully removed issue comment',
    })
    .input(z.object({ commentId: z.string() })),
  postIssueIssueIdStatus: oc
    .route({
      method: 'POST',
      path: '/issue/{issueId}/{status}',
      tags: ['issue'],
      summary: "Update an issue's status",
      description:
        "Updates an issue's status to approved or declined. Also returns the issue in a JSON object.\n\nRequires the `MANAGE_ISSUES` permission or `ADMIN`.\n",
      successDescription: 'Issue status changed',
    })
    .input(
      z.object({
        issueId: z.string().meta({ examples: ['1'] }),
        status: z.enum(['open', 'resolved']),
      }),
    )
    .output(IssueSchema),
  getKeywordKeywordId: oc
    .route({
      method: 'GET',
      path: '/keyword/{keywordId}',
      tags: ['other'],
      summary: 'Get keyword',
      description: 'Returns a single keyword in JSON format.\n',
      successDescription: 'Keyword returned',
    })
    .input(
      z.object({
        keywordId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] }),
      }),
    )
    .output(KeywordSchema),
  getWatchprovidersRegions: oc
    .route({
      method: 'GET',
      path: '/watchproviders/regions',
      tags: ['other'],
      summary: 'Get watch provider regions',
      description: 'Returns a list of all available watch provider regions.\n',
      successDescription: 'Watch provider regions returned',
    })
    .output(z.array(WatchProviderRegionSchema)),
  getWatchprovidersMovies: oc
    .route({
      method: 'GET',
      path: '/watchproviders/movies',
      tags: ['other'],
      summary: 'Get watch provider movies',
      description: 'Returns a list of all available watch providers for movies.\n',
      successDescription: 'Watch providers for movies returned',
    })
    .input(z.object({ watchRegion: z.string().meta({ examples: ['US'] }) }))
    .output(z.array(WatchProviderDetailsSchema)),
  getWatchprovidersTv: oc
    .route({
      method: 'GET',
      path: '/watchproviders/tv',
      tags: ['other'],
      summary: 'Get watch provider series',
      description: 'Returns a list of all available watch providers for series.\n',
      successDescription: 'Watch providers for series returned',
    })
    .input(z.object({ watchRegion: z.string().meta({ examples: ['US'] }) }))
    .output(z.array(WatchProviderDetailsSchema)),
}
