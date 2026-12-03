import { os } from '@orpc/server'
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

export const getSettingsMain = os
  .route({
    method: 'GET',
    path: '/settings/main',
    tags: ['settings'],
    summary: 'Get main settings',
    description: 'Retrieves all main settings in a JSON object.',
  })
  .output(MainSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsMain = os
  .route({
    method: 'POST',
    path: '/settings/main',
    tags: ['settings'],
    summary: 'Update main settings',
    description: 'Updates main settings with the provided values.',
    successDescription: 'Values were sucessfully updated',
  })
  .input(MainSettingsSchema)
  .output(MainSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsMainRegenerate = os
  .route({
    method: 'POST',
    path: '/settings/main/regenerate',
    tags: ['settings'],
    summary: 'Get main settings with newly-generated API key',
    description: 'Returns main settings in a JSON object, using the new API key.',
  })
  .output(MainSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsPlex = os
  .route({
    method: 'GET',
    path: '/settings/plex',
    tags: ['settings'],
    summary: 'Get Plex settings',
    description: 'Retrieves current Plex settings.',
  })
  .output(PlexSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsPlex = os
  .route({
    method: 'POST',
    path: '/settings/plex',
    tags: ['settings'],
    summary: 'Update Plex settings',
    description: 'Updates Plex settings with the provided values.',
    successDescription: 'Values were successfully updated',
  })
  .input(PlexSettingsSchema)
  .output(PlexSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsPlexLibrary = os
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
  .output(z.array(PlexLibrarySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsPlexSync = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsPlexSync = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsPlexDevicesServers = os
  .route({
    method: 'GET',
    path: '/settings/plex/devices/servers',
    tags: ['settings'],
    summary: "Gets the user's available Plex servers",
    description: 'Returns a list of available Plex servers and their connectivity state',
  })
  .output(z.array(PlexDeviceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsPlexUsers = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsTautulli = os
  .route({
    method: 'GET',
    path: '/settings/tautulli',
    tags: ['settings'],
    summary: 'Get Tautulli settings',
    description: 'Retrieves current Tautulli settings.',
  })
  .output(TautulliSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsTautulli = os
  .route({
    method: 'POST',
    path: '/settings/tautulli',
    tags: ['settings'],
    summary: 'Update Tautulli settings',
    description: 'Updates Tautulli settings with the provided values.',
    successDescription: 'Values were successfully updated',
  })
  .input(TautulliSettingsSchema)
  .output(TautulliSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsRadarr = os
  .route({
    method: 'GET',
    path: '/settings/radarr',
    tags: ['settings'],
    summary: 'Get Radarr settings',
    description: 'Returns all Radarr settings in a JSON array.',
    successDescription: 'Values were returned',
  })
  .output(z.array(RadarrSettingsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsRadarr = os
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
  .output(RadarrSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsRadarrTest = os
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
  .output(z.object({ profiles: z.array(ServiceProfileSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSettingsRadarrRadarrId = os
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
  .output(RadarrSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSettingsRadarrRadarrId = os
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
  .output(RadarrSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsRadarrRadarrIdProfiles = os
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
  .output(z.array(ServiceProfileSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsSonarr = os
  .route({
    method: 'GET',
    path: '/settings/sonarr',
    tags: ['settings'],
    summary: 'Get Sonarr settings',
    description: 'Returns all Sonarr settings in a JSON array.',
    successDescription: 'Values were returned',
  })
  .output(z.array(SonarrSettingsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsSonarr = os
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
  .output(SonarrSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsSonarrTest = os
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
  .output(z.object({ profiles: z.array(ServiceProfileSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSettingsSonarrSonarrId = os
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
  .output(SonarrSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSettingsSonarrSonarrId = os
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
  .output(SonarrSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsPublic = os
  .route({
    method: 'GET',
    path: '/settings/public',
    tags: ['settings'],
    summary: 'Get public settings',
    description:
      'Returns settings that are not protected or sensitive. Mainly used to determine if the application has been configured for the first time.',
    successDescription: 'Public settings returned',
  })
  .output(PublicSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsInitialize = os
  .route({
    method: 'POST',
    path: '/settings/initialize',
    tags: ['settings'],
    summary: 'Initialize application',
    description:
      'Sets the app as initialized, allowing the user to navigate to pages other than the setup page.',
    successDescription: 'Public settings returned',
  })
  .output(PublicSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsJobs = os
  .route({
    method: 'GET',
    path: '/settings/jobs',
    tags: ['settings'],
    summary: 'Get scheduled jobs',
    description:
      'Returns list of all scheduled jobs and details about their next execution time in a JSON array.',
    successDescription: 'Scheduled jobs returned',
  })
  .output(z.array(JobSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsJobsJobIdRun = os
  .route({
    method: 'POST',
    path: '/settings/jobs/{jobId}/run',
    tags: ['settings'],
    summary: 'Invoke a specific job',
    description: 'Invokes a specific job to run. Will return the new job status in JSON format.',
    successDescription: 'Invoked job returned',
  })
  .input(z.object({ jobId: z.string() }))
  .output(JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsJobsJobIdCancel = os
  .route({
    method: 'POST',
    path: '/settings/jobs/{jobId}/cancel',
    tags: ['settings'],
    summary: 'Cancel a specific job',
    description: 'Cancels a specific job. Will return the new job status in JSON format.',
    successDescription: 'Canceled job returned',
  })
  .input(z.object({ jobId: z.string() }))
  .output(JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsJobsJobIdSchedule = os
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
  .output(JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsCache = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsCacheCacheIdFlush = os
  .route({
    method: 'POST',
    path: '/settings/cache/{cacheId}/flush',
    tags: ['settings'],
    summary: 'Flush a specific cache',
    description: 'Flushes all data from the cache ID provided',
    successStatus: 204,
    successDescription: 'Flushed cache',
  })
  .input(z.object({ cacheId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsLogs = os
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
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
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
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsNotificationsEmail = os
  .route({
    method: 'GET',
    path: '/settings/notifications/email',
    tags: ['settings'],
    summary: 'Get email notification settings',
    description: 'Returns current email notification settings in a JSON object.',
    successDescription: 'Returned email settings',
  })
  .output(NotificationEmailSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsNotificationsEmail = os
  .route({
    method: 'POST',
    path: '/settings/notifications/email',
    tags: ['settings'],
    summary: 'Update email notification settings',
    description: 'Updates email notification settings with provided values',
    successDescription: 'Values were sucessfully updated',
  })
  .input(NotificationEmailSettingsSchema)
  .output(NotificationEmailSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsNotificationsEmailTest = os
  .route({
    method: 'POST',
    path: '/settings/notifications/email/test',
    tags: ['settings'],
    summary: 'Test email settings',
    description: 'Sends a test notification to the email agent.',
    successStatus: 204,
    successDescription: 'Test notification attempted',
  })
  .input(NotificationEmailSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsNotificationsDiscord = os
  .route({
    method: 'GET',
    path: '/settings/notifications/discord',
    tags: ['settings'],
    summary: 'Get Discord notification settings',
    description: 'Returns current Discord notification settings in a JSON object.',
    successDescription: 'Returned Discord settings',
  })
  .output(DiscordSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsNotificationsDiscord = os
  .route({
    method: 'POST',
    path: '/settings/notifications/discord',
    tags: ['settings'],
    summary: 'Update Discord notification settings',
    description: 'Updates Discord notification settings with the provided values.',
    successDescription: 'Values were sucessfully updated',
  })
  .input(DiscordSettingsSchema)
  .output(DiscordSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsNotificationsDiscordTest = os
  .route({
    method: 'POST',
    path: '/settings/notifications/discord/test',
    tags: ['settings'],
    summary: 'Test Discord settings',
    description: 'Sends a test notification to the Discord agent.',
    successStatus: 204,
    successDescription: 'Test notification attempted',
  })
  .input(DiscordSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsNotificationsLunasea = os
  .route({
    method: 'GET',
    path: '/settings/notifications/lunasea',
    tags: ['settings'],
    summary: 'Get LunaSea notification settings',
    description: 'Returns current LunaSea notification settings in a JSON object.',
    successDescription: 'Returned LunaSea settings',
  })
  .output(LunaSeaSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsNotificationsLunasea = os
  .route({
    method: 'POST',
    path: '/settings/notifications/lunasea',
    tags: ['settings'],
    summary: 'Update LunaSea notification settings',
    description: 'Updates LunaSea notification settings with the provided values.',
    successDescription: 'Values were sucessfully updated',
  })
  .input(LunaSeaSettingsSchema)
  .output(LunaSeaSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsNotificationsLunaseaTest = os
  .route({
    method: 'POST',
    path: '/settings/notifications/lunasea/test',
    tags: ['settings'],
    summary: 'Test LunaSea settings',
    description: 'Sends a test notification to the LunaSea agent.',
    successStatus: 204,
    successDescription: 'Test notification attempted',
  })
  .input(LunaSeaSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsNotificationsPushbullet = os
  .route({
    method: 'GET',
    path: '/settings/notifications/pushbullet',
    tags: ['settings'],
    summary: 'Get Pushbullet notification settings',
    description: 'Returns current Pushbullet notification settings in a JSON object.',
    successDescription: 'Returned Pushbullet settings',
  })
  .output(PushbulletSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsNotificationsPushbullet = os
  .route({
    method: 'POST',
    path: '/settings/notifications/pushbullet',
    tags: ['settings'],
    summary: 'Update Pushbullet notification settings',
    description: 'Update Pushbullet notification settings with the provided values.',
    successDescription: 'Values were sucessfully updated',
  })
  .input(PushbulletSettingsSchema)
  .output(PushbulletSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsNotificationsPushbulletTest = os
  .route({
    method: 'POST',
    path: '/settings/notifications/pushbullet/test',
    tags: ['settings'],
    summary: 'Test Pushbullet settings',
    description: 'Sends a test notification to the Pushbullet agent.',
    successStatus: 204,
    successDescription: 'Test notification attempted',
  })
  .input(PushbulletSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsNotificationsPushover = os
  .route({
    method: 'GET',
    path: '/settings/notifications/pushover',
    tags: ['settings'],
    summary: 'Get Pushover notification settings',
    description: 'Returns current Pushover notification settings in a JSON object.',
    successDescription: 'Returned Pushover settings',
  })
  .output(PushoverSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsNotificationsPushover = os
  .route({
    method: 'POST',
    path: '/settings/notifications/pushover',
    tags: ['settings'],
    summary: 'Update Pushover notification settings',
    description: 'Update Pushover notification settings with the provided values.',
    successDescription: 'Values were sucessfully updated',
  })
  .input(PushoverSettingsSchema)
  .output(PushoverSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsNotificationsPushoverTest = os
  .route({
    method: 'POST',
    path: '/settings/notifications/pushover/test',
    tags: ['settings'],
    summary: 'Test Pushover settings',
    description: 'Sends a test notification to the Pushover agent.',
    successStatus: 204,
    successDescription: 'Test notification attempted',
  })
  .input(PushoverSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsNotificationsPushoverSounds = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsNotificationsGotify = os
  .route({
    method: 'GET',
    path: '/settings/notifications/gotify',
    tags: ['settings'],
    summary: 'Get Gotify notification settings',
    description: 'Returns current Gotify notification settings in a JSON object.',
    successDescription: 'Returned Gotify settings',
  })
  .output(GotifySettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsNotificationsGotify = os
  .route({
    method: 'POST',
    path: '/settings/notifications/gotify',
    tags: ['settings'],
    summary: 'Update Gotify notification settings',
    description: 'Update Gotify notification settings with the provided values.',
    successDescription: 'Values were sucessfully updated',
  })
  .input(GotifySettingsSchema)
  .output(GotifySettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsNotificationsGotifyTest = os
  .route({
    method: 'POST',
    path: '/settings/notifications/gotify/test',
    tags: ['settings'],
    summary: 'Test Gotify settings',
    description: 'Sends a test notification to the Gotify agent.',
    successStatus: 204,
    successDescription: 'Test notification attempted',
  })
  .input(GotifySettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsNotificationsSlack = os
  .route({
    method: 'GET',
    path: '/settings/notifications/slack',
    tags: ['settings'],
    summary: 'Get Slack notification settings',
    description: 'Returns current Slack notification settings in a JSON object.',
    successDescription: 'Returned slack settings',
  })
  .output(SlackSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsNotificationsSlack = os
  .route({
    method: 'POST',
    path: '/settings/notifications/slack',
    tags: ['settings'],
    summary: 'Update Slack notification settings',
    description: 'Updates Slack notification settings with the provided values.',
    successDescription: 'Values were sucessfully updated',
  })
  .input(SlackSettingsSchema)
  .output(SlackSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsNotificationsSlackTest = os
  .route({
    method: 'POST',
    path: '/settings/notifications/slack/test',
    tags: ['settings'],
    summary: 'Test Slack settings',
    description: 'Sends a test notification to the Slack agent.',
    successStatus: 204,
    successDescription: 'Test notification attempted',
  })
  .input(SlackSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsNotificationsTelegram = os
  .route({
    method: 'GET',
    path: '/settings/notifications/telegram',
    tags: ['settings'],
    summary: 'Get Telegram notification settings',
    description: 'Returns current Telegram notification settings in a JSON object.',
    successDescription: 'Returned Telegram settings',
  })
  .output(TelegramSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsNotificationsTelegram = os
  .route({
    method: 'POST',
    path: '/settings/notifications/telegram',
    tags: ['settings'],
    summary: 'Update Telegram notification settings',
    description: 'Update Telegram notification settings with the provided values.',
    successDescription: 'Values were sucessfully updated',
  })
  .input(TelegramSettingsSchema)
  .output(TelegramSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsNotificationsTelegramTest = os
  .route({
    method: 'POST',
    path: '/settings/notifications/telegram/test',
    tags: ['settings'],
    summary: 'Test Telegram settings',
    description: 'Sends a test notification to the Telegram agent.',
    successStatus: 204,
    successDescription: 'Test notification attempted',
  })
  .input(TelegramSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsNotificationsWebpush = os
  .route({
    method: 'GET',
    path: '/settings/notifications/webpush',
    tags: ['settings'],
    summary: 'Get Web Push notification settings',
    description: 'Returns current Web Push notification settings in a JSON object.',
    successDescription: 'Returned web push settings',
  })
  .output(WebPushSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsNotificationsWebpush = os
  .route({
    method: 'POST',
    path: '/settings/notifications/webpush',
    tags: ['settings'],
    summary: 'Update Web Push notification settings',
    description: 'Updates Web Push notification settings with the provided values.',
    successDescription: 'Values were sucessfully updated',
  })
  .input(WebPushSettingsSchema)
  .output(WebPushSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsNotificationsWebpushTest = os
  .route({
    method: 'POST',
    path: '/settings/notifications/webpush/test',
    tags: ['settings'],
    summary: 'Test Web Push settings',
    description: 'Sends a test notification to the Web Push agent.',
    successStatus: 204,
    successDescription: 'Test notification attempted',
  })
  .input(WebPushSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsNotificationsWebhook = os
  .route({
    method: 'GET',
    path: '/settings/notifications/webhook',
    tags: ['settings'],
    summary: 'Get webhook notification settings',
    description: 'Returns current webhook notification settings in a JSON object.',
    successDescription: 'Returned webhook settings',
  })
  .output(WebhookSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsNotificationsWebhook = os
  .route({
    method: 'POST',
    path: '/settings/notifications/webhook',
    tags: ['settings'],
    summary: 'Update webhook notification settings',
    description: 'Updates webhook notification settings with the provided values.',
    successDescription: 'Values were sucessfully updated',
  })
  .input(WebhookSettingsSchema)
  .output(WebhookSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsNotificationsWebhookTest = os
  .route({
    method: 'POST',
    path: '/settings/notifications/webhook/test',
    tags: ['settings'],
    summary: 'Test webhook settings',
    description: 'Sends a test notification to the webhook agent.',
    successStatus: 204,
    successDescription: 'Test notification attempted',
  })
  .input(WebhookSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsDiscover = os
  .route({
    method: 'GET',
    path: '/settings/discover',
    tags: ['settings'],
    summary: 'Get all discover sliders',
    description: 'Returns all discovery sliders. Built-in and custom made.',
    successDescription: 'Returned all discovery sliders',
  })
  .output(z.array(DiscoverSliderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsDiscover = os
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
  .output(z.array(DiscoverSliderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSettingsDiscoverSliderId = os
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
  .output(DiscoverSliderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSettingsDiscoverSliderId = os
  .route({
    method: 'DELETE',
    path: '/settings/discover/{sliderId}',
    tags: ['settings'],
    summary: 'Delete slider by ID',
    description: 'Deletes the slider with the provided sliderId. Requires the `ADMIN` permission.',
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
  .output(DiscoverSliderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsDiscoverAdd = os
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
  .output(DiscoverSliderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsDiscoverReset = os
  .route({
    method: 'GET',
    path: '/settings/discover/reset',
    tags: ['settings'],
    summary: 'Reset all discover sliders',
    description:
      'Resets all discovery sliders to the default values. Requires the `ADMIN` permission.',
    successStatus: 204,
    successDescription: 'All sliders reset to defaults',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsAbout = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
